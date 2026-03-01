const express = require('express');

// Very simple in-memory auth for demo only
// Accepts any username/password and returns a fake JWT-like token.

module.exports = function createAuthRouter({ sharedState }) {
  const router = express.Router();

  router.post('/login', (req, res) => {
    const { username, password } = req.body || {};

    if (!username || !password) {
      return res.status(400).json({ error: 'username and password are required' });
    }

    const token = Buffer.from(`${username}:${Date.now()}`).toString('base64');

    // Minimal audit log for logins
    sharedState.lastLogin = {
      username,
      at: new Date().toISOString(),
      ip: req.ip,
    };

    res.json({
      token,
      user: {
        id: username,
        name: username,
        roles: ['analyst'],
      },
    });
  });

  return router;
};

