
import pool from "../config/db.js";

// CREATE: Menambahkan kegiatan
export const createTask = async (req, res) => {
  try {
    const { user_id, title, description } = req.body;

    if (!user_id || !title) {
      return res.status(400).json({
        message: "user_id dan title wajib diisi",
      });
    }

    const result = await pool.query(
      `INSERT INTO tasks (user_id, title, description)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [user_id, title, description || null]
    );

    res.status(201).json({
      message: "Kegiatan berhasil ditambahkan",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Create task error:", error.message);
    res.status(500).json({
      message: "Terjadi kesalahan pada server",
    });
  }
};

// READ: Melihat semua kegiatan
export const getTasks = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM tasks ORDER BY created_at DESC"
    );

    res.status(200).json({
      message: "Daftar kegiatan berhasil diambil",
      data: result.rows,
    });
  } catch (error) {
    console.error("Get tasks error:", error.message);
    res.status(500).json({
      message: "Terjadi kesalahan pada server",
    });
  }
};

// UPDATE: Mengubah kegiatan
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const result = await pool.query(
      `UPDATE tasks
       SET title = $1, description = $2, status = $3
       WHERE id = $4
       RETURNING *`,
      [title, description || null, status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Kegiatan tidak ditemukan",
      });
    }

    res.status(200).json({
      message: "Kegiatan berhasil diperbarui",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Update task error:", error.message);
    res.status(500).json({
      message: "Terjadi kesalahan pada server",
    });
  }
};

// DELETE: Menghapus kegiatan
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Kegiatan tidak ditemukan",
      });
    }

    res.status(200).json({
      message: "Kegiatan berhasil dihapus",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Delete task error:", error.message);
    res.status(500).json({
      message: "Terjadi kesalahan pada server",
    });
  }
};
