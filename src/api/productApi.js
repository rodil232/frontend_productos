import axios from "axios";

const apiUrl = "http://localhost:8000"; 

const productApi = axios.create({
  baseURL: apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para agregar token automáticamente
productApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar 401 y cerrar sesión automáticamente
productApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("auth_token"); // Elimina token
      window.location.href = "/login";      // Redirige al login
    }
    return Promise.reject(error);
  }
);

export default productApi;
