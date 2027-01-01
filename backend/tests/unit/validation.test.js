
import test from "node:test";
import assert from "node:assert/strict";

import {
  validateCredentials,
  validateRegistration,
} from "../../src/utils/validation.js";

// LOGIN TESTS

test("Login berhasil jika email dan password tersedia", () => {
  const result = validateCredentials({
    email: "alex@example.com",
    password: "password123",
  });

  assert.equal(result.valid, true);
});

test("Login gagal jika email kosong", () => {
  const result = validateCredentials({
    email: "",
    password: "password123",
  });

  assert.equal(result.valid, false);
});

test("Login gagal jika password kosong", () => {
  const result = validateCredentials({
    email: "alex@example.com",
    password: "",
  });

  assert.equal(result.valid, false);
});

// REGISTRATION TESTS

test("Registrasi berhasil jika semua data tersedia", () => {
  const result = validateRegistration({
    name: "Alex Morgan",
    email: "alex@example.com",
    password: "password123",
  });

  assert.equal(result.valid, true);
});

test("Registrasi gagal jika nama kosong", () => {
  const result = validateRegistration({
    name: "",
    email: "alex@example.com",
    password: "password123",
  });

  assert.equal(result.valid, false);
});

test("Registrasi gagal jika email kosong", () => {
  const result = validateRegistration({
    name: "Alex Morgan",
    email: "",
    password: "password123",
  });

  assert.equal(result.valid, false);
});

test("Registrasi gagal jika password kosong", () => {
  const result = validateRegistration({
    name: "Alex Morgan",
    email: "alex@example.com",
    password: "",
  });

  assert.equal(result.valid, false);
});