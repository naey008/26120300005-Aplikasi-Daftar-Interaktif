import pool from "../config/db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import crypto from "node:crypto";

import {
  validateCredentials,
  validateRegistration,
} from "../utils/validation.js";

// REGISTER

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const validation = validateRegistration({
      name,
      email,
      password,
    });

    if (!validation.valid) {
      return res.status(400).json({
        message: validation.message,
      });
    }

    // Hash password menggunakan bcrypt
    const passwordHash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, 'user')
       RETURNING id, name, email, role`,
      [name, email, passwordHash]
    );

    res.status(201).json({
      message: "Registrasi berhasil",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Register error:", error.message);

    res.status(500).json({
      message: "Registrasi gagal",
    });
  }
};

// LOGIN

export const login = async (req, res) => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET belum dikonfigurasi");
    }

    const { email, password } = req.body;

    const validation = validateCredentials({
      email,
      password,
    });

    if (!validation.valid) {
      return res.status(400).json({
        message: validation.message,
      });
    }

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    const user = result.rows[0];

    // Bandingkan password dengan hash di database
    const passwordMatch = user
      ? await bcrypt.compare(password, user.password)
      : false;

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Email atau password salah",
      });
    }

    // token
    const token = jwt.sign(
  {
    id: user.id,
    email: user.email,
    role: user.role,
  },
  process.env.JWT_SECRET,
  {
    expiresIn: process.env.JWT_EXPIRES_IN || "15m",
  }
);

    res.status(200).json({
      message: "Login berhasil",
      token,
    });
  } catch (error) {
    console.error("Login error:", error.message);

    res.status(500).json({
      message: "Terjadi kesalahan server",
    });
  }
};

// LOGOUT

export const logout = async (req, res) => {
  try {
    const tokenHash = crypto
      .createHash("sha256")
      .update(req.token)
      .digest("hex");

    const expiresAt = new Date(
      req.tokenPayload.exp * 1000
    );

    await pool.query(
      `INSERT INTO revoked_tokens (token_hash, expires_at)
       VALUES ($1, $2)
       ON CONFLICT (token_hash) DO NOTHING`,
      [tokenHash, expiresAt]
    );

    res.status(200).json({
      message: "Logout berhasil. Token sudah dicabut.",
    });
  } catch (error) {
    console.error("Logout error:", error.message);

    res.status(500).json({
      message: "Logout gagal",
    });
  }
};

// ADMIN ONLY

export const adminOnly = async (req, res) => {
  res.status(200).json({
    message: "Selamat datang di halaman admin",
    user: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
};