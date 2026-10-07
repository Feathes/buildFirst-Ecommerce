import { createContext, useState } from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    return (
        <ProductContext.Provider value={{ products, setProducts, loading, setLoading, error, setError }}>
            {children}
        </ProductContext.Provider>
    );
};