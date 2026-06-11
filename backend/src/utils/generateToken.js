const jwt = require('jsonwebtoken');

const generateToken = (payload, secret, expiresIn) => {
  const key = secret || process.env.JWT_SECRET || 'dev-secret-key'
  return jwt.sign(payload, key, { expiresIn });
};

module.exports = generateToken;
