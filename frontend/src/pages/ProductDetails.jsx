import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import "../styles/home.css";
import { useProduct } from "../hooks/useProduct.js";
import { useAuth } from "../hooks/useAuth.js";
import { useCart } from "../hooks/useCart.js";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();
  const { handleAdd, loading: cartLoading, error: cartError } = useCart();
  const { handleGetProductById, loading, error } = useProduct();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    handleGetProductById(id)
      .then(setProduct)          // product local state mein
      .catch(() => {});
  }, [id]);

  const onAdd = async () => {
    if (!user) return navigate("/login");   // login nahi hai to login par bhejo

    try {
      await handleAdd(product._id, qty);    // ← yahan product ki id + quantity
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch {
      // error cart context mein set ho chuka hai, neeche dikhega
    }
  };

  if (loading && !product) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><p className="error">{error}</p></div>;
  if (!product) return null;

  const outOfStock = product.stock < 1;

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to home</Link>

      <div className="detail">
        <img className="detail__image" src={product.imageUrl} alt={product.name} />

        <div className="detail__info">
          <span className="detail__tag">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="rating">⭐ {product.rating} ({product.numReviews} reviews)</p>
          <p className="detail__price">₹{Number(product.price).toLocaleString("en-IN")}</p>
          <p className="detail__stock">
            {outOfStock ? "Out of stock" : `${product.stock} in stock`}
          </p>
          <p className="detail__desc">{product.description}</p>

          <div className="detail__actions">
            <input
              className="qty"
              type="number"
              min="1"
              max={product.stock}
              value={qty}
              onChange={(e) =>
                setQty(Math.min(product.stock, Math.max(1, Number(e.target.value) || 1)))
              }
            />
            <button
              className="btn-main"
              onClick={onAdd}
              disabled={outOfStock || cartLoading}
            >
              {cartLoading ? "Adding..." : added ? "Added ✓" : "Add to cart"}
            </button>
          </div>

          {cartError && <p className="error">{cartError}</p>}
        </div>
      </div>
    </div>
  );
}