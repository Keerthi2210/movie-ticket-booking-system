import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 10000,
});

export function getApiError(error) {
  const response = error.response?.data;
  if (typeof response === "string" && response.trim()) return response;
  if (typeof response?.message === "string") return response.message;
  if (error.code === "ERR_NETWORK") {
    return "Could not reach the server. Check that the backend is running.";
  }
  return error.message || "The request could not be completed.";
}

export default api;
