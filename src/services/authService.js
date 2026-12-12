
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

export function signup(values) {
  return request("/auth/signup", values);
}

export function verifyOtp(values) {
  return request("/auth/verify-otp", values);
}

export function resendOtp(values) {
  return request("/auth/resend-otp", values);
}
