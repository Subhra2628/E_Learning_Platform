
import axios from "axios";

const adminApi = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// REQUEST INTERCEPTOR
adminApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR
adminApi.interceptors.response.use(
  (response) => response,

  (error) => {
    console.log("API Error Status:", error.response?.status);
    console.log("API Error Message:", error.response?.data);

    if (error.response?.status === 401) {
      console.log("Removing admin token...");

      localStorage.removeItem("adminToken");

      window.dispatchEvent(
        new Event("admin-auth-changed")
      );

      window.location.href = "/admin/login";
    }

    return Promise.reject(error);
  }
);

export default adminApi;
