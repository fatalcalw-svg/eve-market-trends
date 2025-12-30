import axios from "axios";

const apiBase =
  (import.meta.env.VITE_API_BASE as string) || "http://localhost:4000";

const instance = axios.create({
  baseURL: apiBase,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

export default instance;
