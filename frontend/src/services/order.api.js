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
    return (await fn()).data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const createPaymentOrder = () => wrap(() => api.post("/orders/payment"));
export const createOrder = (payload) => wrap(() => api.post("/orders", payload));
export const getMyOrders = () => wrap(() => api.get("/orders/my"));
export const getAllOrders = () => wrap(() => api.get("/orders/admin/all"));
export const updateOrderStatus = (id, status) =>
  wrap(() => api.put(`/orders/admin/${id}/status`, { status }));