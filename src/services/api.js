import axios from "axios";

const api = axios.create({
baseURL: "https://ecombackend-w8w7.onrender.com/"
});

export default api;