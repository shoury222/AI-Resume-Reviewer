import axios from "axios";

const api = axios.create({
    baseURL: "https://abc123.ngrok-free.app",
});

export default api;