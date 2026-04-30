// frontend/src/services/api.js
import axios from "axios";

const API = "http://127.0.0.1:8000";

// Axios instance create karo (better practice)
const api = axios.create({
    baseURL: API,
    headers: {
        "Content-Type": "application/json",
    },
});

// API functions
export const signup = (data) => api.post("/signup", data);
export const login = (data) => api.post("/login", data);
export const getProducts = () => api.get("/products");

export default api;

axios.get("/products", {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`
  }
});
