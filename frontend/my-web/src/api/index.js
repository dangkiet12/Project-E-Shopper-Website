import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api"
})

export const imageUrl = "http://localhost:3000"

export default api