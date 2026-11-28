
import axios from "axios";

const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

if (!ACCESS_TOKEN) {
  throw new Error("TMDB token is missing. Check your .env.local file.");
}

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",

  headers: {
    accept: "application/json",
    Authorization: `Bearer ${ACCESS_TOKEN}`,
  },

  params: {
    language: "en-US",
  },
});

export default api;
