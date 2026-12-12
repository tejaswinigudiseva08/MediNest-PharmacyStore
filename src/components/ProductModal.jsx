import { useEffect, useState } from "react";
import { useStore } from "../context/StoreContext";
import { inr } from "../lib/format";
import { discountFor } from "./ProductCard";

export default function ProductModal() {
  const { selectedProduct: product, setSelectedProduct, addToCart, toggleWishlist, wishlist, reviews, submitReview, user, isAdmin } = useStore();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [done, setDone] = useState("");

  const close = () => { setSelectedProduct(null); setDone(""); };

  useEffect(() => {
    if (!product) return undefined;
    const onKey = (event) => { if (event.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [product]);

  if (!product) return null;

  const wished = wishlist.includes(product.id);
  const { percent, mrp } = discountFor(product);
  const all = [
    ...(reviews[product.id] || []),
    ...(product.reviewText || []).map((text, index) => ({ id: `sample-${index}`, name: "MediNest customer", rating: 5, comment: text, date: "Sample review" })),
  ].reverse();

  function onSubmit(event) {
    event.preventDefault();
    if (!comment.trim()) return;
    submitReview(product.id, { rating, comment: comment.trim(), date: new Date().toLocaleDateString("en-IN") });
    if (user) { setComment(""); setRating(5); setDone("Thanks! Your review has been added."); } else close();
  }

  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={product.name} onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Close"><i className="bi bi-x-lg" /></button>
        <div className="modal-grid">
          <img src={product.image} alt={product.name} referrerPolicy="no-referrer"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = product.fallbackImage; }} />
          <div>
            <span className="eyebrow">{product.category}</span>
            <h2 className="display">{product.name}</h2>
            <div className="rating big">{product.reviews > 0 ? <><i className="bi bi-star-fill" /> {product.rating} <span>({all.length} reviews)</span></> : <span>No ratings yet</span>}</div>
            <div className="price big"><b>{inr(product.price)}</b><s>{inr(mrp)}</s><span className="badge-inline">{percent}% off</span></div>
            <p className="muted">{product.description}. Please read the product packaging and consult a qualified professional when needed.</p>
            <p className={product.stock <= 0 ? "text-bad" : "text-ok"}><b>{product.stock <= 0 ? "Currently out of stock" : `${product.stock} units available`}</b></p>
            {!isAdmin && (
              <div className="row-gap">
                <button className="btn btn-primary grow" disabled={product.stock <= 0} onClick={() => { addToCart(product.id); if (user) close(); }}>Add to cart</button>
                <button className="btn btn-light" aria-label="Toggle wishlist" onClick={() => toggleWishlist(product.id)}><i className={`bi ${wished ? "bi-heart-fill" : "bi-heart"}`} /></button>
              </div>
            )}
          </div>
        </div>

        <section className="reviews">
          <h3 className="display">Reviews &amp; experiences</h3>
          {!isAdmin && (
            <form onSubmit={onSubmit} className="review-form">
              <div className="stars" role="radiogroup" aria-label="Your rating">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button type="button" key={n} role="radio" aria-checked={n === rating} className={n <= rating ? "on" : ""} onClick={() => setRating(n)} aria-label={`${n} stars`}>★</button>
                ))}
              </div>
              <div className="field">
                <label htmlFor="review-text">Write a review</label>
                <textarea id="review-text" rows="2" value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Share your experience with this product" required />
              </div>
              <button className="btn btn-primary" type="submit">{user ? "Submit review" : "Sign in to submit review"}</button>
              {done && <span className="text-ok" role="status"> {done}</span>}
            </form>
          )}
          <div className="review-list">
            {all.map((item) => (
              <article key={item.id} className="review">
                <div className="review-stars">{"★".repeat(item.rating || 5)}{"☆".repeat(5 - (item.rating || 5))}</div>
                <p>“{item.comment}”</p>
                <small>{item.name} · {item.date}</small>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
