import { setupRequestInterceptor } from "@/client/request";
import { setupResponseInterceptor } from "@/client/response";
import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json",
  },
});

setupRequestInterceptor(api);

setupResponseInterceptor(api);


export default api;