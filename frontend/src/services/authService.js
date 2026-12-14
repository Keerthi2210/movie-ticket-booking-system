import api from "./api";

export async function loginUser(credentials) {
  const response = await api.post("/users/login", credentials);
  return response.data;
}

export async function registerUser(user) {
  const response = await api.post("/users/register", user);
  return response.data;
}

export function getCurrentUser() {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return user && Number.isInteger(Number(user.id)) && Number(user.id) > 0
      ? user
      : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
}

export function saveCurrentUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

export function clearCurrentUser() {
  localStorage.removeItem("user");
}