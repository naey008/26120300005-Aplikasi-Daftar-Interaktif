
import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import crypto from "node:crypto";

// Memeriksa token pengguna
export const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Token tidak ditemukan",
      });
    }

    const token = authHeader.split(" ")[1];

    // Verifikasi signature dan expiration token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const tokenHash = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

const revoked = await pool.query(
  "SELECT id FROM revoked_tokens WHERE token_hash = $1",
  [tokenHash]
);

if (revoked.rows.length > 0) {
  return res.status(401).json({
    message: "Token sudah tidak berlaku. Silakan login kembali.",
  });
}

    // Ambil data pengguna terbaru dari database
    const result = await pool.query(
      "SELECT id, name, email, role FROM users WHERE id = $1",
      [decoded.id]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: "Pengguna tidak ditemukan",
      });
    }

    req.user = result.rows[0];
    req.token = token;
    req.tokenPayload = decoded;

    next();
  } 
  
    catch (error) {
    if (error.name === "TokenExpiredError" ||
        error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Token tidak valid atau sudah kedaluwarsa",
      });
    }

    console.error("Authentication error:", error.message);

    return res.status(500).json({
      message: "Terjadi kesalahan server",
    });
  }
};

// Memeriksa hak akses admin
export const requireAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Akses ditolak: khusus admin",
    });
  }

  next();
};