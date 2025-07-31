import axios from "axios";

const baseUrl = import.meta.env.VITE_BASE_URL;

const api = axios.create({
  baseURL: baseUrl,
});

// * ADD TOKEN WITH EACH REQUEST
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("kanban_token") || "";
    console.log();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
