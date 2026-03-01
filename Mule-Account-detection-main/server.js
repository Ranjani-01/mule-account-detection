const express = require('express');
const http = require('http');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { v4: uuidv4 } = require('uuid');
const WebSocket = require('ws');

// Import microservice routers/factories
const createAuthRouter = require('./auth-service');
const createTransactionRouter = require('./transaction-service');
const createGraphRouter = require('./graph-service');
const createAlertsRouter = require('./alerts-service');

const app = express();

// --- Core middleware ---
app.use(cors({ origin: '*', credentials: false }));
app.use(express.json());

// Simple request ID + audit trail
app.use((req, res, next) => {
  const requestId = uuidv4();
  req.requestId = requestId;
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    // Basic console audit; can be extended to file if needed
    console.log(
      JSON.stringify({
        type: 'audit',
        requestId,
        method: req.method,
        path: req.originalUrl,
        status: res.statusCode,
        durationMs: duration,
        ip: req.ip,
        timestamp: new Date().toISOString(),
      })
    );
  });

  next();
});

// HTTP logging
app.use(
  morgan('dev', {
    skip: (req) => req.path === '/health',
  })
);

// Rate limiting (simple global limiter)
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// --- Healthcheck ---
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'mule-backend', time: new Date().toISOString() });
});

// --- Shared in-memory stores (no DB) ---
const sharedState = {
  transactions: [],
  alerts: [],
  graph: {
    accounts: {}, // accountId -> { id, country, firstSeen, lastSeen }
    devices: {}, // deviceId -> { id, firstSeen, lastSeen }
    ips: {}, // ip -> { id, firstSeen, lastSeen, country }
    channels: {}, // channelName -> { id }
    relationships: {
      sendsTo: [], // { from, to, txId, amount, timestamp }
      sameDevice: [], // { deviceId, accountIds: [] }
      routedThrough: [], // { txId, ip, channel }
      withdrewAt: [], // for ATM-specific flows
    },
    clusters: [], // simplistic cluster grouping for demo
  },
};

// --- WebSocket server for live alerts ---
const server = http.createServer(app);
const wss = new WebSocket.Server({ server, path: '/ws/alerts' });

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'welcome', message: 'Connected to mule alerts stream.' }));
});

function broadcastAlert(alert) {
  const payload = JSON.stringify({ type: 'alert', data: alert });
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}

// --- Mount microservice routers ---
app.use('/auth', createAuthRouter({ sharedState }));
app.use(
  '/',
  createTransactionRouter({
    sharedState,
    broadcastAlert,
  })
);
app.use('/', createGraphRouter({ sharedState }));
app.use('/', createAlertsRouter({ sharedState, broadcastAlert }));

// Global error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Unhandled error', err);
  res.status(500).json({
    error: 'Internal server error',
    details: process.env.NODE_ENV === 'development' ? String(err) : undefined,
  });
});

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  console.log(`Mule backend listening on http://localhost:${PORT}`);
  console.log('WebSocket alerts at ws://localhost:%d/ws/alerts', PORT);
});

module.exports = server;
