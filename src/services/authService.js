// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972

const API_URL = "http://54.206.156.195:8000";

export async function login(username, password) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Login failed");
  }

  const result = await response.json();
  if (result.success && result.data) {
    const { token, refresh_token, user } = result.data;
    return { token, refresh_token, user };
  } else {
    throw new Error("Login failed unexpectedly.");
  }
}

export async function register(username, email, password) {
  const response = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, email, password })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Registration failed");
  }

  return await response.json();
}



