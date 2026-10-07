import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProduct.js";
import BackButton from "../components/BackButton.jsx";
import "../styles/createProduct.css";

const CATEGORIES = ["Electronics", "Fashion", "Home", "Beauty", "Sports", "Books"];

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { handleGetProductById, handleUpdateProduct, loading, error } = useProduct();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });
  const [currentImage, setCurrentImage] = useState("");   // product ki purani image
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [fetching, setFetching] = useState(true);          // sirf page load ke liye
  const [loadError, setLoadError] = useState("");

  // purani values form mein bharo
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const p = await handleGetProductById(id);
        setForm({
          name: p.name || "",
          description: p.description || "",
          price: p.price ?? "",
          category: p.category || "",
          stock: p.stock ?? "",
        });
        setCurrentImage(p.imageUrl || "");
      } catch (err) {
        setLoadError(err.message || "Product load nahi hua");
      } finally {
        setFetching(false);
      }
    };
    fetchProduct();
  }, [id]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onFileChange = (e) => {
    const picked = e.target.files[0];
    if (!picked) return;
    if (preview) URL.revokeObjectURL(preview);
    setFile(picked);
    setPreview(URL.createObjectURL(picked));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    if (file) data.append("image", file);   // sirf nayi image chuni ho tab bhejo

    try {
      await handleUpdateProduct(id, data);
      navigate("/");
    } catch {
      // error context mein set ho chuka hai, neeche dikhega
    }
  };

  if (fetching) {
    return (
      <section className="cp">
        <p>Loading...</p>
      </section>
    );
  }

  if (loadError) {
    return (
      <section className="cp">
        <div className="cp__topbar">
          <BackButton to="/" label="Home" />
        </div>
        <p className="cp__error">{loadError}</p>
      </section>
    );
  }

  const shownImage = preview || currentImage;   // nayi chuni to wo, warna purani

  return (
    <section className="cp">
      <div className="cp__topbar">
        <BackButton to="/" label="Home" />
      </div>

      <div className="cp__header">
        <h1>Edit Product</h1>
        <p>Badlav karke Save dabao.</p>
      </div>

      <form className="cp__form" onSubmit={handleSubmit}>
        <div className="cp__fields">
          <div className="cp__field">
            <label htmlFor="name">Product name</label>
            <input id="name" name="name" type="text" placeholder="e.g. Wireless Headphones"
                   value={form.name} onChange={onChange} required />
          </div>

          <div className="cp__field">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" rows={4}
                      placeholder="Product ke baare mein likho..."
                      value={form.description} onChange={onChange} required />
          </div>

          <div className="cp__row">
            <div className="cp__field">
              <label htmlFor="price">Price (₹)</label>
              <input id="price" name="price" type="number" min="0" step="0.01"
                     placeholder="999" value={form.price} onChange={onChange} required />
            </div>
            <div className="cp__field">
              <label htmlFor="stock">Stock</label>
              <input id="stock" name="stock" type="number" min="0" step="1"
                     placeholder="50" value={form.stock} onChange={onChange} required />
            </div>
          </div>

          <div className="cp__field">
            <label htmlFor="category">Category</label>
            <input id="category" name="category" type="text" list="categories"
                   placeholder="Chuno ya khud likho" value={form.category}
                   onChange={onChange} required />
            <datalist id="categories">
              {CATEGORIES.map((c) => <option key={c} value={c} />)}
            </datalist>
          </div>

          <div className="cp__field">
            <label htmlFor="image">Product image (badalni ho tabhi chuno)</label>
            <input id="image" type="file" accept="image/*" onChange={onFileChange} />
            {file && <span className="cp__filename">{file.name}</span>}
          </div>
        </div>

        <aside className="cp__side">
          <div className="cp__preview">
            {shownImage ? (
              <img src={shownImage} alt="Preview" />
            ) : (
              <div className="cp__placeholder">
                <span>🖼️</span>
                <p>Image nahi hai</p>
              </div>
            )}
          </div>

          <div className="cp__summary">
            <b>{form.name || "Product name"}</b>
            <span className="cp__price">
              ₹{Number(form.price || 0).toLocaleString("en-IN")}
            </span>
            {form.category && <span className="cp__tag">{form.category}</span>}
          </div>

          {error && <p className="cp__error">{error}</p>}

          <button className="cp__submit" type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </aside>
      </form>
    </section>
  );
}