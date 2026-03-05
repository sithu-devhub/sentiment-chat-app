// src/utils/authorizedFetch.js

// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972

import { jwtDecode } from 'jwt-decode';

const API_URL = "http://54.206.156.195:8000";

/**
 * Refreshes access token using the refresh token.
 */
export async function refreshAccessToken(refreshToken) {
  const response = await fetch(`${API_URL}/api/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ refresh_token: refreshToken })
  });

  if (!response.ok) {
    throw new Error("Token refresh failed");
  }

  const result = await response.json();
  return result.data;
}

/**
 * Gets a valid token, refreshing it if expired. Redirects if invalid.
 */
export async function getValidToken(navigate) {
  let token = localStorage.getItem('token');
  console.log('[enterChatroom] localStorage token =', token);
  const refreshToken = localStorage.getItem('refresh_token');

  if (!token || typeof token !== 'string' || token.trim() === '') {
    console.warn('[getValidToken] No token in storage');
    localStorage.clear();
    if (navigate) navigate('/login');
    throw new Error('No valid token');
  }

  try {
    const { exp } = jwtDecode(token);
    const now = Date.now() / 1000;

    if (exp < now && refreshToken) {
      console.log('[getValidToken] Token expired. Refreshing...');
      const newTokens = await refreshAccessToken(refreshToken);
      localStorage.setItem('token', newTokens.token);
      localStorage.setItem('refresh_token', newTokens.refresh_token);
      token = newTokens.token;
      console.log('[getValidToken] Token successfully refreshed:', token);
    }

    return token;
  } catch (err) {
    console.error('[getValidToken] Failed to decode or refresh token:', err);
    localStorage.clear();
    if (navigate) navigate('/login');
    throw err;
  }
}


/**
 * Authenticated fetch wrapper that auto-refreshes tokens if needed.
 */
export async function authorizedFetch(url, options = {}) {
  let token = localStorage.getItem('token');
  const refreshToken = localStorage.getItem('refresh_token');

  const headers = {
    ...(options.headers || {}),
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  };

  let response = await fetch(url, { ...options, headers });

  if (response.status === 401 && refreshToken) {
    try {
      const newTokens = await refreshAccessToken(refreshToken);
      localStorage.setItem("token", newTokens.token);
      localStorage.setItem("refresh_token", newTokens.refresh_token);

      headers.Authorization = `Bearer ${newTokens.token}`;
      response = await fetch(url, { ...options, headers });
    } catch (err) {
      console.error("[authorizedFetch] Token refresh failed:", err);
      localStorage.clear();
      window.location.href = "/login";
    }
  }

  return response;
}
