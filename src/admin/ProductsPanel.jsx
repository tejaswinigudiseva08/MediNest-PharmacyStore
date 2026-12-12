import { useMemo, useState } from "react";
import { useStore } from "../context/StoreContext";
import { categories } from "../data/products";
import { inr } from "../lib/format";

const EMPTY = { name: "", category: "Medicines", description: "", price: "", stock: "", image: "" };

function resizeImage(file, done) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const max = 700;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      done(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

export default function ProductsPanel() {
  const { products, saveProduct, deleteProduct, notify } = useStore();
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState("");
  const [confirmId, setConfirmId] = useState(null);

  const shown = useMemo(
    () => products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase())),
    [products, query]
  );
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  function submit(event) {
    event.preventDefault();
    saveProduct(form, editingId);
    setForm(EMPTY);
    setEditingId(null);
  }

  function startEdit(product) {
    setEditingId(product.id);
    setForm({ name: product.name, category: product.category, description: product.description, price: product.price, stock: product.stock, image: product.image });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <h1 className="display">Inventory</h1>
      <form className="card pad" onSubmit={submit}>
        <h3 className="display">{editingId ? "Update product" : "Add a product"}</h3>
        <div className="form-grid">
          <div className="field"><label htmlFor="p-name">Product name</label><input id="p-name" required value={form.name} onChange={set("name")} /></div>
          <div className="field"><label htmlFor="p-cat">Category</label>
            <select id="p-cat" value={form.category} onChange={set("category")}>{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select></div>
          <div className="field"><label htmlFor="p-price">Price (₹)</label><input id="p-price" type="number" min="1" required value={form.price} onChange={set("price")} /></div>
          <div className="field"><label htmlFor="p-stock">Stock quantity</label><input id="p-stock" type="number" min="0" required value={form.stock} onChange={set("stock")} /></div>
          <div className="field wide"><label htmlFor="p-desc">Short description</label><input id="p-desc" required value={form.description} onChange={set("description")} /></div>
          <div className="field"><label htmlFor="p-url">Image URL</label><input id="p-url" value={form.image.startsWith("data:") ? "" : form.image} onChange={set("image")} placeholder="https://…" /></div>
          <div className="field"><label htmlFor="p-file">Or upload a photo</label>
            <input id="p-file" type="file" accept="image/*" onChange={(event) => event.target.files[0] && resizeImage(event.target.files[0], (image) => setForm((current) => ({ ...current, image })))} /></div>
          {form.image && <img className="thumb" src={form.image} alt="Preview" />}
        </div>
        <div className="row-gap">
          <button className="btn btn-primary">{editingId ? "Save changes" : "Add product"}</button>
          {editingId && <button type="button" className="btn btn-light" onClick={() => { setEditingId(null); setForm(EMPTY); }}>Cancel</button>}
        </div>
      </form>

      <section className="card pad spaced-top">
        <div className="between">
          <h3 className="display">All products ({shown.length})</h3>
          <div className="field inline"><label className="sr-only" htmlFor="inv-search">Search inventory</label><input id="inv-search" placeholder="Search inventory" value={query} onChange={(event) => setQuery(event.target.value)} /></div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Product</th><th>Category</th><th className="num">Price</th><th className="num">Stock</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {shown.map((product) => (
                <tr key={product.id}>
                  <td><div className="cell-product"><img src={product.image} alt="" referrerPolicy="no-referrer" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = product.fallbackImage; }} /><b>{product.name}</b></div></td>
                  <td>{product.category}</td>
                  <td className="num">{inr(product.price)}</td>
                  <td className="num">{product.stock}</td>
                  <td><span className={`badge ${product.stock === 0 ? "badge-bad" : product.stock < 5 ? "badge-warn" : "badge-ok"}`}>{product.stock === 0 ? "Out of stock" : product.stock < 5 ? "Low stock" : "In stock"}</span></td>
                  <td className="actions">
                    <button className="icon-btn" onClick={() => startEdit(product)} aria-label={`Edit ${product.name}`}><i className="bi bi-pencil" /></button>
                    {confirmId === product.id ? (
                      <>
                        <button className="btn btn-sm btn-danger" onClick={() => { deleteProduct(product.id); setConfirmId(null); notify("Product deleted"); }}>Confirm delete</button>
                        <button className="btn btn-sm btn-light" onClick={() => setConfirmId(null)}>Keep</button>
                      </>
                    ) : <button className="icon-btn danger" onClick={() => setConfirmId(product.id)} aria-label={`Delete ${product.name}`}><i className="bi bi-trash" /></button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
