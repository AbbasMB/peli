// EKSAMEN: Q5 (Async/await), Q6 (localStorage), Q7 (JWT Login), Q12 (Fetch POST)

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:7070/api").replace(/\/$/, "");
const API_URL = `${API_BASE_URL}/auth`;

const login = async (username, password) => {
  console.log('Sender login request');
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Login fejlede");
  }

  const data = await response.json();
  localStorage.setItem("token", data.token);
  localStorage.setItem("username", username);
  return data;
};

const register = async (username, password) => {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Registrering fejlede");
  }

  const data = await response.json();
  localStorage.setItem("token", data.token);
  localStorage.setItem("username", username);
  return data;
};

const getToken = () => {
  return localStorage.getItem("token");
};

const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

const getUsername = () => {
  return localStorage.getItem("username");
};

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
};

export const authService = {
  login,
  register,
  isAuthenticated,
  getToken,
  getUsername,
  logout,
};
