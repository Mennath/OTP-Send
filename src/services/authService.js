
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function request(endpoint, body) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// Register
export function signup(values) {
  return request("/auth/signup", values);
}

// Verify OTP
export function verifyOtp(values) {
  return request("/auth/verify-otp", values);
}

// Resend OTP
export function resendOtp(values) {
  return request("/auth/resend-otp", values);
}

// Login
export function login(values) {
  return request("/auth/login", values);
}

// Forgot Password
export function forgotPassword(values) {
  return request("/auth/forgot-password", values);
}

// Reset Password
export function resetPassword(values) {
  return request("/auth/reset-password", values);
}
