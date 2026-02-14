import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

// automatski dodaje token ako postoji
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  console.log(token,'TOKEN')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
