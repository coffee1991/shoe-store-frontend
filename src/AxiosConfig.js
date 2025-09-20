import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",  // tu backend Spring Boot
  withCredentials: true              // permite enviar cookies/sesiones
});

export default api;
