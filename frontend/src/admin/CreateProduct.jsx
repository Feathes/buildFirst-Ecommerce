import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProduct } from "../hooks/useProduct.js";
import BackButton from "../components/BackButton.jsx";
import "../styles/createProduct.css";

const CATEGORIES = ["Electronics", "Fashion", "Home", "Beauty", "Sports", "Books"];

export default function CreateProduct() {
  const { handleCreateProduct, loading, error } = useProduct();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "", 
    description: "",
    price: "",
    category: "",
    stock: "",
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onFileChange = (e) => {
    const picked = e.target.files[0];
    if (!picked) return;
    if (preview) URL.revokeObjectURL(preview);   // purana preview memory se hatao
    setFile(picked);
    setPreview(URL.createObjectURL(picked));     // upload se pehle local preview
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    if (file) data.append("image", file);   // "image" = backend ke upload.single("...") wala naam

    try {
      await handleCreateProduct(data);
      navigate("/");
    } catch {
      // error context mein set ho chuka hai, neeche dikhega
    }
  };

  return (
    <section className="cp">
      <div className="cp__topbar">
        <BackButton to="/" label="Home" />
      </div>

      <div className="cp__header">
        <h1>Create Product</h1>
        <p>Store mein naya product add karo.</p>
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
            <label htmlFor="image">Product image</label>
           <input id="image" type="file" accept="image/*" onChange={onFileChange} required />
            {file && <span className="cp__filename">{file.name}</span>}
          </div>
        </div>

        <aside className="cp__side">
          <div className="cp__preview">
            {preview ? (
              <img src={preview} alt="Preview" />
            ) : (
              <div className="cp__placeholder">
                <span>🖼️</span>
                <p>Image preview yahan dikhega</p>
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
            {loading ? "Creating..." : "Create Product"}
          </button>
        </aside>
      </form>
    </section>
  );
}