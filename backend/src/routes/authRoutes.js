
import express from "express";

import {
  register,
  login,
  logout,
  adminOnly,
} from "../controllers/authController.js";

import {
  authenticateToken,
  requireAdmin,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Register dan login tidak membutuhkan token
router.post("/register", register);
router.post("/login", login);

// Logout membutuhkan token valid
router.post("/logout", authenticateToken, logout);

// Endpoint khusus admin
router.get("/admin", authenticateToken, requireAdmin, adminOnly);

export default router;