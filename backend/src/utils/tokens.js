const jwt = require('jsonwebtoken');

const buildUserResponse = (user) => ({
  id: user._id,
  email: user.email,
});

const generateAccessToken = (user) =>
  jwt.sign(buildUserResponse(user), process.env.JWT_SECRET, { expiresIn: '15m' });

const generateRefreshToken = (user) =>
  jwt.sign(buildUserResponse(user), process.env.JWT_SECRET, { expiresIn: '7d' });

module.exports = {
  buildUserResponse,
  generateAccessToken,
  generateRefreshToken,
};
