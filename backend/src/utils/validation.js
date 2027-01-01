
export function validateCredentials({ email, password } = {}) {
  if (!email || !password) {
    return {
      valid: false,
      message: "Email dan password wajib diisi",
    };
  }

  return { valid: true };
}

export function validateRegistration({ name, email, password } = {}) {
  if (!name || !email || !password) {
    return {
      valid: false,
      message: "Semua data wajib diisi",
    };
  }

  return { valid: true };
}