const axios = require('axios');

// Simple wrapper around the Python ML microservice (FastAPI in /model)
// Falls back to heuristic scoring if the model is unavailable.

async function callMlService(transaction) {
  const timeoutMs = 800; // keep total latency under 2s including other work

  try {
    const response = await axios.post('http://localhost:8000/ml/score', transaction, {
      timeout: timeoutMs,
    });
    return response.data;
  } catch (err) {
    console.warn('ML service unavailable, falling back to heuristic scoring:', err.message);
    return null;
  }
}

function heuristicScore(tx) {
  const amount = Number(tx.amount) || 0;
  let score = 20;

  // Velocity approximation (simple: more recent tx from same account -> higher score)
  const recentCount = (tx.recentFromAccount || 0) + (tx.recentToAccount || 0);

  score += Math.min(amount / 1000, 40); // amount weight
  score += Math.min(recentCount * 10, 30); // frequency weight

  if (tx.channel === 'ATM') score += 10;
  if (tx.channel === 'UPI') score += 5;
  if (tx.country && ['RU', 'CN', 'IR'].includes(tx.country)) score += 15;

  score = Math.max(0, Math.min(100, score));

  return {
    riskScore: score,
    muleProbability: Math.round(score / 100 * 90) / 100, // 0–0.9
    clusterId: `CL-${(tx.from_account || 'X').slice(0, 4)}-${(tx.to_account || 'Y').slice(0, 4)}`,
    confidence: 0.75,
    mode: 'heuristic',
  };
}

async function scoreTransaction(txWithContext) {
  const mlResult = await callMlService(txWithContext);

  if (mlResult && typeof mlResult.riskScore === 'number') {
    return {
      riskScore: mlResult.riskScore,
      muleProbability: mlResult.muleProbability,
      clusterId: mlResult.clusterId,
      confidence: mlResult.confidence,
      mode: 'ml',
    };
  }

  return heuristicScore(txWithContext);
}

module.exports = {
  scoreTransaction,
};

