import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Include cookies in requests
});


const wrap = async (fn) => {
  try {
    const res = await fn();
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const getCart = () => wrap(() => api.get("/cart"));
export const addToCart = (productId, quantity = 1) => wrap(() => api.post("/cart/add", { productId, quantity }));
export const updateCartItem = (productId, quantity) => wrap(() => api.put("/cart/update", { productId, quantity }));
export const removeFromCart = (productId) => wrap(() => api.delete(`/cart/remove/${productId}`));