import axios from "axios";
import { toast } from "react-toastify";
import useStore from "../store/store";

const baseUrl = import.meta.env.VITE_BASE_URL;

const api = axios.create({
  baseURL: baseUrl,
});

// * ADD TOKEN WITH EACH REQUEST
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("kanban_token") || "";

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// * TOAST 401 ERRORS AND  UNEXPECTED ERRORS
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      if (error.code === "ECONNABORTED") {
        toast.error("Request timed out. Please try again later");
      } else if (!error.response) {
        toast.error("Network error. Please check your internet connection");
      } else if (error.response.status === 401) {
        toast.error("Unauthorized. Please log in again.");
        localStorage.removeItem("kanban_token");
        const setToken = useStore((s) => s.setToken);
        const token = useStore((s) => s.token);
        setToken(null);
        console.log("axios", token);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
