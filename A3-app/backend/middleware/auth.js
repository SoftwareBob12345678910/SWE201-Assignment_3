const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/config');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }

    // Verify JWT token and extract userId
    const decoded = jwt.verify(token, JWT_SECRET);
    
    if (!decoded.userId) {
      return res.status(401).json({ success: false, message: 'Invalid token format' });
    }

    // Set userId in request for use in controllers
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

module.exports = authMiddleware;
