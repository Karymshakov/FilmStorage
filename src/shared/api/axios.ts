import axios from "axios";

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || "";

export const axiosInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: API_KEY,
  },
  headers: {
    "Content-Type": "application/json",
  },
});

