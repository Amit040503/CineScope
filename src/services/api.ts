
import axios from "axios";

const api = axios.create({
  baseURL: "/api/tmdb",
  headers: {
    accept: "application/json",
  },
  params: {
    language: "en-US",
  },
});

export default api;
