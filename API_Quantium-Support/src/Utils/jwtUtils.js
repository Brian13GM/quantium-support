const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.JWT_SECRET || 'mi_secreto_jwt';
const REFRESH_SECRET_KEY = process.env.JWT_REFRESH_SECRET || 'mi_secreto_refresh';

const generateAccessToken = (payload, expiresIn = '15m') => {
  return jwt.sign(payload, SECRET_KEY, { expiresIn });
};

const generateRefreshToken = (payload, expiresIn = '7d') => {
  return jwt.sign(payload, REFRESH_SECRET_KEY, { expiresIn });
};

const verifyAccessToken = (token) => {
  return jwt.verify(token, SECRET_KEY);
};

const verifyRefreshToken = (token) => {
  return jwt.verify(token, REFRESH_SECRET_KEY);
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};