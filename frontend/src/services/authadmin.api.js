import axios from "axios";

const api = axios.create({
    baseURL: "/api",
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true, // Include cookies in requests
});


export const getAllUsers = async () => {
    try {
        const response = await api.get("/auth/admin/getUsers");
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
}



