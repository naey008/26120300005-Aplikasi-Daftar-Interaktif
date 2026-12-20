
import pool from "../config/db.js";
import jwt from "jsonwebtoken";

// REGISTER
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Semua data wajib diisi",
      });
    }

    // password disimpan tanpa hashing
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, 'user')
       RETURNING id, name, email, role`,
      [name, email, password]
    );

    res.status(201).json({
      message: "Registrasi berhasil",
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      message: "Registrasi gagal",
    });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Email tidak terdaftar",
      });
    }

    const user = result.rows[0];

    if (password !== user.password) {
      return res.status(401).json({
        message: "Password salah",
      });
    }

    // JWT secret ditulis langsung
    // token tidak memiliki expiration
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      "rahasia123"
    );

    res.status(200).json({
      message: "Login berhasil",
      token,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      message: "Terjadi kesalahan server",
    });
  }
};

// LOGOUT
export const logout = async (req, res) => {
  res.status(200).json({
    message: "Logout berhasil",
  });
};

// ADMIN ONLY
export const adminOnly = async (req, res) => {
  // role dipercaya dari request body
  if (req.body.role !== "admin") {
    return res.status(401).json({
      message: "Akses ditolak",
    });
  }

  res.status(200).json({
    message: "Selamat datang di halaman admin",
  });
};