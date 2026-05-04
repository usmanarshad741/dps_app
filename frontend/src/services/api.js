import axios from "axios";

// ✅ Vercel ke liye relative path use karo
const api = axios.create({
    baseURL: "/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// ✅ Token automatically attach hoga har request me
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ✅ API functions
export const signup = (data) => api.post("/signup", data);
export const login = (data) => api.post("/login", data);
export const getProducts = () => api.get("/products");

export default api;