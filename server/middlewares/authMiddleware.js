const jwt = require('jsonwebtoken');
const httpError = require('../models/errorModel');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, info) => {
      if (err) {
        return next(new httpError("Unauthorized. Invalid or expired token", 401));
      }

      req.user = info; // contains { id, email } from jwt.sign
      next();
    });

  } else {
    return next(new httpError("Unauthenticated. No token provided", 401));
  }
};

module.exports = authMiddleware;
