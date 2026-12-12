import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import { useStore } from "../context/StoreContext";
import { inr } from "../lib/format";

export default function Cart() {
  const { cartItems, setCartQuantity, priceCart } = useStore();
  const pricing = priceCart({ couponCode: "", usePoints: false });

  if (!cartItems.length) {
    return (
      <main className="container page">
        <PageHeader eyebrow="YOUR SHOPPING BAG" title="Your cart" />
        <EmptyState title="Your cart is taking a little break" text="Add something useful for your everyday care." actionLabel="Explore products" />
      </main>
    );
  }

  return (
    <main className="container page">
      <PageHeader eyebrow="YOUR SHOPPING BAG" title="Your cart" subtitle="Everything you picked, in one place." />
      <div className="split">
        <div className="card list">
          {cartItems.map(({ product, quantity }) => (
            <div className="cart-row" key={product.id}>
              <img src={product.image} alt="" referrerPolicy="no-referrer" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = product.fallbackImage; }} />
              <div className="grow"><b>{product.name}</b><small className="muted block">{product.category}</small><b>{inr(product.price)}</b></div>
              <div className="qty" role="group" aria-label={`Quantity of ${product.name}`}>
                <button onClick={() => setCartQuantity(product.id, quantity - 1)} aria-label="Decrease">−</button>
                <span>{quantity}</span>
                <button disabled={quantity >= product.stock} onClick={() => setCartQuantity(product.id, quantity + 1)} aria-label="Increase">+</button>
              </div>
              <button className="icon-btn" onClick={() => setCartQuantity(product.id, 0)} aria-label={`Remove ${product.name}`}><i className="bi bi-trash" /></button>
            </div>
          ))}
        </div>
        <aside className="card summary">
          <h3 className="display">Order summary</h3>
          <div className="line"><span>Subtotal</span><b>{inr(pricing.subtotal)}</b></div>
          <div className="line"><span>Delivery</span><b>{pricing.delivery ? inr(pricing.delivery) : "Free"}</b></div>
          <div className="line total"><span>Total</span><b>{inr(pricing.total)}</b></div>
          <p className="muted small">Coupons and reward points are applied at checkout.</p>
          <Link to="/checkout" className="btn btn-accent btn-block">Continue to checkout</Link>
        </aside>
      </div>
    </main>
  );
}
