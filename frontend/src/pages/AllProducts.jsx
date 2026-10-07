import { useEffect } from "react";
import ProductCard from "../components/ProductCard.jsx";
import "../styles/home.css";
import { useProduct } from "../hooks/useProduct.js";
import BackButton from "../components/BackButton.jsx";


// products = array of all products (API / state / dummy data)
export default function AllProducts() {

  const { products, loading, error, handleGetAllProducts } = useProduct();

  useEffect(() => {
    handleGetAllProducts().catch(() => {});
  }, []);

  return (
    <section className="container section">

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
        <div className="profile__topbar">
                  <BackButton />
             </div>

      <h2>Featured products</h2>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}
