import axios from "axios";

const api = axios.create({
  baseURL: "https://notes-backend-ye27.onrender.com/api",
});

export default api;
