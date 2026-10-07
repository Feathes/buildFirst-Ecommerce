import { useContext } from "react";
import { ProductContext } from "../context/ProductContext.jsx";
import {
    createProduct, getAllProducts, getProductById, updateProduct, deleteProduct,
} from "../services/product.api.js";

export const useProduct = () => {
    const { products, setProducts, loading, setLoading, error, setError } = useContext(ProductContext);

    const run = async (fn) => {
        setLoading(true);
        setError("");
        try {
            return await fn();
        } catch (err) {
            setError(err.message || "Something went wrong");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const handleCreateProduct = (productData) =>
        run(async () => {
            const data = await createProduct(productData);
            const product = data.product || data;
            setProducts((prev) => [...prev, product]);
            return product;
        });

    const handleGetAllProducts = () =>
        run(async () => {
            const data = await getAllProducts();
            const list = data.products || data;
            setProducts(list);
            return list;
        });

    const handleGetProductById = (id) =>
        run(async () => {
            const data = await getProductById(id);
            return data.product || data;          // list ko mat chhedo
        });

    const handleUpdateProduct = (id, productData) =>
        run(async () => {
            const data = await updateProduct(id, productData);
            const updated = data.product || data;
            setProducts((prev) => prev.map((p) => (p._id === id ? updated : p)));
            return updated;
        });

    const handleDeleteProduct = (id) =>
        run(async () => {
            await deleteProduct(id);
            setProducts((prev) => prev.filter((p) => p._id !== id));
        });

    return {
        products, loading, error,
        handleCreateProduct, handleGetAllProducts, handleGetProductById,
        handleUpdateProduct, handleDeleteProduct,
    };
};