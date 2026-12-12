import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { categories } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useStore } from "../context/StoreContext";

const categoryStyle = [
  { icon: "bi-capsule", bg: "#dff1ec", fg: "#0b6e5e" },
  { icon: "bi-heart-pulse", bg: "#fff1cc", fg: "#9a6b00" },
  { icon: "bi-droplet", bg: "#e1ecf7", fg: "#2d6a9f" },
  { icon: "bi-stars", bg: "#eee5f7", fg: "#6b3fa0" },
  { icon: "bi-balloon-heart", bg: "#ffe8d9", fg: "#b8321a" },
  { icon: "bi-activity", bg: "#e8f3da", fg: "#4b7a12" },
];

export default function Home() {
  const { products, wishlist, toggleWishlist, addToCart, setSelectedProduct, isAdmin, isCustomer } = useStore();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 50);
    } else window.scrollTo(0, 0);
  }, [hash]);

  const deals = products.filter((product) => product.stock > 0).slice(0, 8);

  return (
    <main>
      <section className="container hero-grid">
        <div className="hero-main">
          <span className="tag">FIRST ORDER</span>
          <h1 className="display">Flat 25% off<br />on medicines</h1>
          <p>Upload a prescription and a pharmacist verifies it. Use code <b>FIRST25</b> at checkout.</p>
          <div className="row-gap">
            <Link className="btn btn-white" to={isCustomer ? "/prescriptions" : "/login"}>Upload prescription</Link>
            <Link className="btn btn-ghost" to="/products">Shop now</Link>
          </div>
        </div>
        <div className="hero-side">
          <div className="promo promo-peach">
            <h3 className="display">Earn while you care</h3>
            <p>Collect points on every order and redeem them at checkout.</p>
            <Link className="btn btn-accent" to="/rewards">View rewards</Link>
          </div>
          <div className="promo promo-blue">
            <h3 className="display">Never miss a dose</h3>
            <p>Set reminders and reorder in one tap.</p>
            <Link className="btn btn-primary" to="/health">Health dashboard</Link>
          </div>
        </div>
      </section>

      <section className="container trust">
        <div><i className="bi bi-shield-check" /><span><b>Pharmacist verified</b><small>Every prescription reviewed</small></span></div>
        <div><i className="bi bi-truck" /><span><b>Live order tracking</b><small>Placed to delivered</small></span></div>
        <div><i className="bi bi-receipt" /><span><b>Printable invoices</b><small>For every order</small></span></div>
        <div><i className="bi bi-headset" /><span><b>24/7 support</b><small>Here when you need us</small></span></div>
      </section>

      <section className="container section" id="categories">
        <div className="section-head"><h2 className="display">Shop by category</h2><Link to="/products" className="btn btn-light">View all</Link></div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <Link key={category.name} to={`/products?category=${encodeURIComponent(category.name)}`} className="category-tile">
              <span className="cat-icon" style={{ background: categoryStyle[index].bg, color: categoryStyle[index].fg }}><i className={`bi ${categoryStyle[index].icon}`} /></span>
              <b>{category.name}</b><small>{category.description}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head"><h2 className="display">Deals of the day</h2><Link to="/products" className="btn btn-light">Shop all</Link></div>
        <div className="product-grid">
          {deals.map((product) => (
            <ProductCard key={product.id} product={product} wished={wishlist.includes(product.id)} onWishlist={toggleWishlist} onAdd={addToCart} onDetails={setSelectedProduct} readOnly={isAdmin} />
          ))}
        </div>
      </section>

      <section className="container section" id="about">
        <div className="band">
          <div>
            <span className="tag tag-gold">THE MEDINEST PROMISE</span>
            <h2 className="display">A little more care. Every single day.</h2>
            <p>Genuine products, transparent pricing and a pharmacist one tap away.</p>
          </div>
          <Link className="btn btn-accent" to="/products">Discover your essentials</Link>
        </div>
      </section>
    </main>
  );
}
