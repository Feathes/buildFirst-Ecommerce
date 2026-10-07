import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Include cookies in requests
});

export const login = async (email, password) => {
  try {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
    } catch (error) {
    throw error.response.data;
  } 
}


export const register = async (name, email, password) => {
  try {
    const response = await api.post("/auth/register", { name, email, password });
    return response.data;
    } catch (error) {
    throw error.response.data;
  }
}

export const verifyOtp = async (email, otp) => {
  try {
    const response = await api.post("/auth/verifyOtp", { email, otp });
    return response.data;
    } catch (error) {
    throw error.response.data;
  }
}

export const logout = async () => {
  try {
    const response = await api.get("/auth/logout"); 
    return response.data;
    } catch (error) {   
    throw error.response.data;  
    }
}


export const getCurrentUser = async () => {
  try {
    const response = await api.get("/auth/getme");
    return response.data;
  }
    catch (error) { 
    throw error.response.data;
    }
}

