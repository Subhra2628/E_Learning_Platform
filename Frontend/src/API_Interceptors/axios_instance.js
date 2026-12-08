
import axios from "axios";

// Create Axios instance
const api = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true,

    headers: {
        "Content-Type": "application/json",
    },
});


// 1. REQUEST INTERCEPTOR
// Attach access token to every request

api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("user_accesstoken");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);


// 2. RESPONSE INTERCEPTOR
// Refresh access token when it expires

api.interceptors.response.use(

    (response) => {
        return response;
    },

    async (error) => {

        const originalRequest = error.config;

        // Check whether access token expired
        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !originalRequest.url?.includes("/refresh-token")
        ) {

            originalRequest._retry = true;

            try {

                // Request new access token
                const response = await api.post("/refresh-token");

                const newAccessToken = response.data.accessToken;

                // Store new access token
                localStorage.setItem(
                    "user_accesstoken",
                    newAccessToken
                );

                // Add new token to original request
                originalRequest.headers.Authorization =
                    `Bearer ${newAccessToken}`;

                // Retry original API request
                return api(originalRequest);

            } catch (refreshError) {

                // Refresh failed: log out user
                localStorage.removeItem("user_accesstoken");

                window.location.href = "/login";

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;
