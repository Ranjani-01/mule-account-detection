const express = require('express');
const { v4: uuidv4 } = require('uuid');

module.exports = function createAlertsRouter({ sharedState, broadcastAlert }) {
  const router = express.Router();

  function createAlert(payload) {
    const alert = {
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      ...payload,
    };
    sharedState.alerts.push(alert);
    if (broadcastAlert) {
      broadcastAlert(alert);
    }
    return alert;
  }

  // Expose helper for other services
  router.createAlert = createAlert;

  // GET /alerts
  router.get('/alerts', (req, res) => {
    const { limit = 50 } = req.query;
    const num = Number(limit) || 50;
    const sorted = [...sharedState.alerts].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    res.json(sorted.slice(0, num));
  });

  return router;
};

