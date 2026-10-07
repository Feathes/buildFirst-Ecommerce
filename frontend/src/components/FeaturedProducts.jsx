import { useEffect } from "react";
import ProductCard from "./ProductCard.jsx";
import "../styles/home.css";
import { useProduct } from "../hooks/useProduct.js";


// products = array of all products (API / state / dummy data)
export default function FeaturedProducts() {

  const { products, loading, error, handleGetAllProducts } = useProduct();

  useEffect(() => {
    handleGetAllProducts().catch(() => {});
  }, []);

  return (
    <section className="container section">

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <h2>Featured products</h2>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}
