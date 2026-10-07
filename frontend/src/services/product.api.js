import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000/api",
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true, // Include cookies in requests
});


export const createProduct = async (productData) => {
    try {
        const response = await api.post("/products/admin/createproduct", productData, {
        headers: { "Content-Type": "multipart/form-data" },
     });
        return response.data;
    }
    catch (error) {
        throw error.response.data;
    }

}

export const getAllProducts = async () => {
    try {
        const response = await api.get("/products");
        return response.data;
    }
    catch (error) {
        throw error.response.data;
    }
}

export const getProductById = async (productId) => {
    try {
        const response = await api.get(`/products/${productId}`);
        return response.data;
    }
    catch (error) {
        throw error.response.data;
    }
}

export const updateProduct = async (productId, productData) => {
    try {
        const response = await api.put(`products/admin/updateproduct/${productId}`, productData);
        return response.data;
    }
    catch (error) {
        throw error.response.data;
    }
}

export const deleteProduct = async (productId) => { 
    try {
        const response = await api.delete(`products/admin/deleteproduct/${productId}`);
        return response.data;
    }
    catch (error) {
        throw error.response.data;
    }   
}