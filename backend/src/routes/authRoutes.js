
import express from "express";

import {
  register,
  login,
  logout,
  adminOnly,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.post("/admin", adminOnly);

export default router;