import axios from "axios";
const api = axios.create({
    baseURL:import.meta.env.VITE_API_URL,
});
// attaches the token to every request (put above "export default")
api.interceptors.request.use((config) => {
  const key = config.url.startsWith("/admin") ? "adminToken" : "token";
  const token = localStorage.getItem(key);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export default api;