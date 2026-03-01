const express = require('express');

// Graph service builds a local in-memory graph of:
// - Accounts, Devices, IPs, Channels
// - Relationships: SENDS_TO, SAME_DEVICE, ROUTED_THROUGH, WITHDREW_AT

function ensureNode(map, key, payloadFactory) {
  if (!map[key]) {
    map[key] = payloadFactory();
  }
  return map[key];
}

function updateGraphForTransaction(graph, tx) {
  const now = new Date().toISOString();

  const accountFrom = ensureNode(graph.accounts, tx.from_account, () => ({
    id: tx.from_account,
    country: tx.country || 'UNKNOWN',
    firstSeen: now,
    lastSeen: now,
  }));
  accountFrom.lastSeen = now;

  const accountTo = ensureNode(graph.accounts, tx.to_account, () => ({
    id: tx.to_account,
    country: tx.country || 'UNKNOWN',
    firstSeen: now,
    lastSeen: now,
  }));
  accountTo.lastSeen = now;

  if (tx.device_id) {
    const device = ensureNode(graph.devices, tx.device_id, () => ({
      id: tx.device_id,
      firstSeen: now,
      lastSeen: now,
      accountIds: new Set(),
    }));
    device.lastSeen = now;
    device.accountIds.add(tx.from_account);
    device.accountIds.add(tx.to_account);
  }

  if (tx.ip_address) {
    ensureNode(graph.ips, tx.ip_address, () => ({
      id: tx.ip_address,
      firstSeen: now,
      lastSeen: now,
      country: tx.country || 'UNKNOWN',
    })).lastSeen = now;
  }

  if (tx.channel) {
    ensureNode(graph.channels, tx.channel, () => ({
      id: tx.channel,
      firstSeen: now,
      lastSeen: now,
    })).lastSeen = now;
  }

  graph.relationships.sendsTo.push({
    from: tx.from_account,
    to: tx.to_account,
    txId: tx.id,
    amount: tx.amount,
    timestamp: tx.timestamp,
  });

  if (tx.device_id) {
    const deviceAccounts = Array.from(graph.devices[tx.device_id].accountIds || []);
    graph.relationships.sameDevice.push({
      deviceId: tx.device_id,
      accountIds: deviceAccounts,
    });
  }

  graph.relationships.routedThrough.push({
    txId: tx.id,
    ip: tx.ip_address,
    channel: tx.channel,
  });

  if (tx.channel === 'ATM') {
    graph.relationships.withdrewAt.push({
      txId: tx.id,
      atmId: tx.device_id || 'UNKNOWN_ATM',
    });
  }

  // Very basic clustering: group by (country + first 2 chars of account)
  const clusterKey = `${tx.country || 'XX'}-${(tx.to_account || '').slice(0, 2)}`;
  let cluster = graph.clusters.find((c) => c.id === clusterKey);
  if (!cluster) {
    cluster = {
      id: clusterKey,
      country: tx.country || 'XX',
      nodeCount: 0,
      txCount: 0,
      riskScoreAvg: 0,
    };
    graph.clusters.push(cluster);
  }
  cluster.txCount += 1;
  cluster.nodeCount = new Set([
    ...(cluster.nodes || []),
    tx.from_account,
    tx.to_account,
  ]).size;
  cluster.riskScoreAvg =
    cluster.riskScoreAvg === 0
      ? tx.riskScore || 0
      : Math.round(((cluster.riskScoreAvg + (tx.riskScore || 0)) / 2) * 10) / 10;
}

module.exports = function createGraphRouter({ sharedState }) {
  const router = express.Router();

  // Expose function for other services
  router.updateGraphForTransaction = (tx) => updateGraphForTransaction(sharedState.graph, tx);

  // GET /accounts/:id
  router.get('/accounts/:id', (req, res) => {
    const id = req.params.id;
    const account = sharedState.graph.accounts[id];
    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }

    const outgoing = sharedState.graph.relationships.sendsTo.filter((r) => r.from === id);
    const incoming = sharedState.graph.relationships.sendsTo.filter((r) => r.to === id);
    const devices = Object.values(sharedState.graph.devices).filter((d) =>
      Array.from(d.accountIds || []).includes(id)
    );

    res.json({
      account,
      outgoing,
      incoming,
      devices: devices.map((d) => ({ id: d.id, firstSeen: d.firstSeen, lastSeen: d.lastSeen })),
    });
  });

  // GET /clusters
  router.get('/clusters', (req, res) => {
    res.json(sharedState.graph.clusters || []);
  });

  // GET /analytics
  router.get('/analytics', (req, res) => {
    const totalTx = sharedState.transactions.length;
    const highRisk = sharedState.transactions.filter((t) => (t.riskScore || 0) >= 80).length;
    const countries = new Set(sharedState.transactions.map((t) => t.country || 'XX'));
    const channels = new Set(sharedState.transactions.map((t) => t.channel || 'UNKNOWN'));

    res.json({
      totalTransactions: totalTx,
      highRiskTransactions: highRisk,
      distinctCountries: countries.size,
      distinctChannels: channels.size,
      clusters: sharedState.graph.clusters || [],
    });
  });

  return router;
};

