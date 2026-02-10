import axios from "axios";

export const axiosInstanse = axios.create({
  baseURL: "https://api.uzum.uz/api",
  headers: { "Content-Type": "Application/json" },
});
