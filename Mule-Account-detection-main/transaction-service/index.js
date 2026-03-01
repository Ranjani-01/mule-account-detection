const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { scoreTransaction } = require('../risk-engine');
const createGraphRouter = require('../graph-service');
const createAlertsRouter = require('../alerts-service');

module.exports = function createTransactionRouter({ sharedState, broadcastAlert }) {
  const router = express.Router();

  // Compose helper routers (for internal methods only; main server also mounts them)
  const graphRouter = createGraphRouter({ sharedState });
  const alertsRouter = createAlertsRouter({ sharedState, broadcastAlert });

  // POST /transactions
  router.post('/transactions', async (req, res, next) => {
    try {
      const {
        from_account,
        to_account,
        amount,
        channel,
        device_id,
        ip_address,
        country,
        timestamp,
      } = req.body || {};

      if (!from_account || !to_account || !amount || !channel || !timestamp) {
        return res.status(400).json({
          error: 'from_account, to_account, amount, channel, and timestamp are required',
        });
      }

      const now = new Date().toISOString();
      const id = uuidv4();

      // Velocity & simple pattern context
      const oneMinuteAgo = Date.now() - 60 * 1000;
      const recentTx = sharedState.transactions.filter((t) => {
        const tTime = new Date(t.timestamp).getTime();
        return tTime >= oneMinuteAgo;
      });
      const recentFrom = recentTx.filter((t) => t.from_account === from_account).length;
      const recentTo = recentTx.filter((t) => t.to_account === to_account).length;

      const txBase = {
        id,
        from_account,
        to_account,
        amount: Number(amount),
        channel,
        device_id,
        ip_address,
        country,
        timestamp,
        createdAt: now,
      };

      const scoringInput = {
        ...txBase,
        recentFromAccount: recentFrom,
        recentToAccount: recentTo,
      };

      // Risk engine call (ML + heuristic fallback)
      const risk = await scoreTransaction(scoringInput);

      const txFull = {
        ...txBase,
        riskScore: risk.riskScore,
        muleProbability: risk.muleProbability,
        clusterId: risk.clusterId,
        confidence: risk.confidence,
        riskMode: risk.mode,
      };

      sharedState.transactions.push(txFull);

      // Update in-memory graph
      graphRouter.updateGraphForTransaction(txFull);

      // Derived pattern flags
      const rapidAfterWallet =
        channel === 'ATM' &&
        sharedState.transactions.some(
          (t) =>
            t.channel === 'UPI' &&
            t.to_account === from_account &&
            new Date(txFull.timestamp).getTime() - new Date(t.timestamp).getTime() < 10 * 60 * 1000
        );

      const crossChannel =
        new Set(
          sharedState.transactions
            .filter((t) => t.from_account === from_account || t.to_account === from_account)
            .map((t) => t.channel)
        ).size > 1;

      // High risk alerts
      const riskThreshold = 80;
      let alert = null;
      if (risk.riskScore >= riskThreshold) {
        alert = alertsRouter.createAlert({
          transactionId: txFull.id,
          riskScore: risk.riskScore,
          muleProbability: risk.muleProbability,
          clusterId: risk.clusterId,
          severity: risk.riskScore >= 95 ? 'CRITICAL' : 'HIGH',
          from_account,
          to_account,
          amount: txFull.amount,
          channel,
          country,
          patterns: {
            rapidAfterWallet,
            crossChannel,
          },
          forensicRoute: {
            from_account,
            to_account,
            device_id,
            ip_address,
            channel,
            country,
          },
        });
      }

      res.json({
        transaction: txFull,
        risk,
        alert,
      });
    } catch (err) {
      next(err);
    }
  });

  return router;
};

