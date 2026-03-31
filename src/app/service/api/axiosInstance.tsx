import axios from "axios";
import { getSession } from "@/app/session/sessionContoller";

const API_BASE_URL = window.__env?.VITE_API_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// REQUEST INTERCEPTOR
api.interceptors.request.use(
  (config) => {
    const token = getSession();

    if (token) {
      // Token expired → clean up
      sessionStorage.clear();
      localStorage.clear();

      // Optional redirect
      window.location.href = "/login";

      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {

      localStorage.clear();
      sessionStorage.clear();

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;
