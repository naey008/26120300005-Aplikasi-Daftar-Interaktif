
import test, { before, after } from "node:test";
import assert from "node:assert/strict";

import app from "../../src/app.js";

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);

  await new Promise((resolve) => {
    server.once("listening", resolve);
  });

  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
});

// ROOT ENDPOINT

test("GET / berhasil menampilkan status server", async () => {
  const response = await fetch(`${baseUrl}/`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.message, "Daftar Kegiatan API is running!");
});

// LOGIN ENDPOINT

test("POST /api/auth/login gagal jika email kosong", async () => {
  const response = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "",
      password: "password123",
    }),
  });

  const data = await response.json();

  assert.equal(response.status, 400);
  assert.equal(data.message, "Email dan password wajib diisi");
});

test("POST /api/auth/login gagal jika password kosong", async () => {
  const response = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "alex@example.com",
      password: "",
    }),
  });

  const data = await response.json();

  assert.equal(response.status, 400);
  assert.equal(data.message, "Email dan password wajib diisi");
});

// REGISTER ENDPOINT

test("POST /api/auth/register gagal jika nama kosong", async () => {
  const response = await fetch(`${baseUrl}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "",
      email: "alex@example.com",
      password: "password123",
    }),
  });

  const data = await response.json();

  assert.equal(response.status, 400);
  assert.equal(data.message, "Semua data wajib diisi");
});

// ADMIN ENDPOINT

test("GET /api/auth/admin ditolak jika token tidak tersedia", async () => {
  const response = await fetch(`${baseUrl}/api/auth/admin`);

  const data = await response.json();

  assert.equal(response.status, 401);
  assert.equal(data.message, "Token tidak ditemukan");
});