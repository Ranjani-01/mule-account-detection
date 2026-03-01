// Simple end-to-end flow test for the mule backend.
// Run with: node test-flow.js (backend must be running on :4000)

const axios = require('axios');
const WebSocket = require('ws');

async function main() {
  console.log('--- Healthcheck ---');
  const health = await axios.get('http://localhost:4000/health');
  console.log(health.data);

  console.log('\n--- WebSocket connect ---');
  const ws = new WebSocket('ws://localhost:4000/ws/alerts');

  ws.on('open', () => {
    console.log('WebSocket connected');
  });

  ws.on('message', (msg) => {
    try {
      const data = JSON.parse(msg.toString());
      console.log('WS message:', data);
    } catch (e) {
      console.log('WS raw:', msg.toString());
    }
  });

  // Wait briefly for WS to connect
  await new Promise((resolve) => setTimeout(resolve, 500));

  console.log('\n--- POST /transactions (low risk) ---');
  const baseTime = new Date().toISOString();
  const lowTx = await axios.post('http://localhost:4000/transactions', {
    from_account: 'ACC1001',
    to_account: 'ACC2001',
    amount: 500,
    channel: 'WEB',
    device_id: 'DEV-1',
    ip_address: '10.0.0.1',
    country: 'IN',
    timestamp: baseTime,
  });
  console.log({
    id: lowTx.data.transaction.id,
    risk: lowTx.data.risk,
    alertCreated: !!lowTx.data.alert,
  });

  console.log('\n--- POST /transactions (high risk, should alert) ---');
  const highTx = await axios.post('http://localhost:4000/transactions', {
    from_account: 'ACC-MULE-1',
    to_account: 'ACC-MULE-2',
    amount: 100000,
    channel: 'ATM',
    device_id: 'ATM-42',
    ip_address: '203.0.113.9',
    country: 'RU',
    timestamp: new Date().toISOString(),
  });
  console.log({
    id: highTx.data.transaction.id,
    risk: highTx.data.risk,
    alertCreated: !!highTx.data.alert,
  });

  console.log('\n--- GET /alerts ---');
  const alerts = await axios.get('http://localhost:4000/alerts');
  console.log(alerts.data.slice(0, 3));

  console.log('\n--- GET /accounts/:id ---');
  const account = await axios.get('http://localhost:4000/accounts/ACC-MULE-1');
  console.log({
    account: account.data.account,
    outgoingCount: account.data.outgoing.length,
    incomingCount: account.data.incoming.length,
  });

  console.log('\n--- GET /analytics ---');
  const analytics = await axios.get('http://localhost:4000/analytics');
  console.log(analytics.data);

  console.log('\n--- GET /clusters ---');
  const clusters = await axios.get('http://localhost:4000/clusters');
  console.log(clusters.data);

  // Give WebSocket a moment to receive any pending alerts then close
  await new Promise((resolve) => setTimeout(resolve, 2000));
  ws.close();
}

main().catch((err) => {
  console.error('Test flow error:', err);
  process.exit(1);
});

