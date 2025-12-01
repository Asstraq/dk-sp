const JWT = require("jsonwebtoken");
const userModel = require("../models/userModel");

async function authMiddleware(req, res, next) {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access Denied: No Token Provided",
      });
    }

    const decoded = JWT.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET);

    req.userId = decoded._id;
    next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Erreur dans le middleware d’authentification",
      error: error.message,
    });
  }
}

module.exports = authMiddleware;
