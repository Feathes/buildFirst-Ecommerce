import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { useProduct } from "../hooks/useProduct.js";
import "../styles/home.css";

export default function ProductCard({ product }) {
  const { user } = useAuth();
  const { handleDeleteProduct } = useProduct();
  const [deleting, setDeleting] = useState(false);
  const [err, setErr] = useState("");

  const isAdmin = user?.role === "admin";

  const onDelete = async () => {
    if (!window.confirm(`"${product.name}" ko delete karna hai? Ye wapas nahi aayega.`)) return;

    setDeleting(true);
    setErr("");
    try {
      await handleDeleteProduct(product._id);   // hook list se card bhi hata deta hai
    } catch (e) {
      setErr(e.message || "Delete nahi hua");
      setDeleting(false);                        // fail hua to card rehta hai, button wapas chalu
    }
  };

  return (
    <div className="product-card">
      <img src={product.imageUrl} alt={product.name} />
      <div className="product-card__body">
        <h3>{product.name}</h3>
        <p className="price">₹{Number(product.price).toLocaleString("en-IN")}</p>

        <Link to={`/product/${product._id}`} className="btn-main">View Product</Link>

        {isAdmin && (
          <div className="product-card__admin">
            <Link to={`/admin/products/${product._id}/edit`} className="pc-btn">
              ✏️ Edit
            </Link>
            <button
              className="pc-btn pc-btn--danger"
              onClick={onDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "🗑️ Delete"}
            </button>
          </div>
        )}

        {err && <p className="product-card__error">{err}</p>}
      </div>
    </div>
  );
}