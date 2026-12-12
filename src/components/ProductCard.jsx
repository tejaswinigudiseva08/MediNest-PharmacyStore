import { inr } from "../lib/format";

export function discountFor(product) {
  // Display-only MRP so the price shows a saving; derived deterministically from the product id.
  const seed = [...product.id].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const percent = [10, 12, 15, 18, 20, 25][seed % 6];
  return { percent, mrp: Math.round(product.price / (1 - percent / 100)) };
}

export default function ProductCard({ product, wished, onWishlist, onAdd, onDetails, readOnly }) {
  const out = product.stock <= 0;
  const { percent, mrp } = discountFor(product);

  return (
    <article className="product-card">
      <div className="product-media" onClick={() => onDetails(product)}>
        {!out && <span className="badge-off">{percent}% OFF</span>}
        <img
          src={product.image} alt={product.name} loading="lazy" referrerPolicy="no-referrer"
          onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = product.fallbackImage; }}
        />
        {!readOnly && (
          <button className={`wish ${wished ? "on" : ""}`} aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={wished}
            onClick={(event) => { event.stopPropagation(); onWishlist(product.id); }}>
            <i className={`bi ${wished ? "bi-heart-fill" : "bi-heart"}`} />
          </button>
        )}
      </div>
      <div className="product-body">
        <span className="product-cat">{product.category}</span>
        <button className="product-title" onClick={() => onDetails(product)}>{product.name}</button>
        <div className="rating">
          {product.reviews > 0 ? <><i className="bi bi-star-fill" /> {product.rating} <span>({product.reviews})</span></> : <span>New</span>}
        </div>
        <span className={`stock ${out ? "out" : product.stock < 5 ? "low" : ""}`}>
          {out ? "Out of stock" : product.stock < 5 ? `Only ${product.stock} left` : "In stock"}
        </span>
        <div className="product-foot">
          <div className="price"><b>{inr(product.price)}</b>{!out && <s>{inr(mrp)}</s>}</div>
          {readOnly
            ? <button className="btn btn-light btn-sm" onClick={() => onDetails(product)}>View</button>
            : <button className="btn btn-primary btn-sm" disabled={out} onClick={() => onAdd(product.id)}>{out ? "Unavailable" : "Add"}</button>}
        </div>
      </div>
    </article>
  );
}
