import { useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useStore } from "../context/StoreContext";
import { COUPONS, POINTS_BLOCK, POINTS_BLOCK_VALUE } from "../lib/pricing";
import { inr } from "../lib/format";

const METHODS = ["UPI", "Credit / Debit Card", "Cash on Delivery", "Net Banking"];

export default function Checkout() {
  const { user, cartItems, priceCart, placeOrder, points } = useStore();
  const navigate = useNavigate();
  const [method, setMethod] = useState("UPI");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [coords, setCoords] = useState(null);
  const [locationNote, setLocationNote] = useState("");
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [usePoints, setUsePoints] = useState(false);
  const [error, setError] = useState("");
  const placed = useRef(false);

  const pricing = priceCart({ couponCode: appliedCoupon, usePoints });
  if (!cartItems.length && !placed.current) return <Navigate to="/cart" replace />;

  function detectLocation() {
    if (!navigator.geolocation) return setLocationNote("Location is not supported by this browser. Enter your address manually.");
    setLocationNote("Requesting location permission…");
    navigator.geolocation.getCurrentPosition(
      ({ coords: position }) => {
        setCoords({ latitude: position.latitude, longitude: position.longitude });
        setLocationNote(`Location captured (${position.latitude.toFixed(4)}, ${position.longitude.toFixed(4)}). Please add house or flat details below.`);
      },
      (failure) => setLocationNote(failure.code === 1 ? "Location permission denied. Enter your address manually." : "Could not detect location. Enter your address manually."),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  function applyCoupon() {
    const code = coupon.trim().toUpperCase();
    setAppliedCoupon(code);
    setError("");
  }

  function confirm(event) {
    event.preventDefault();
    const result = placeOrder({ address, phone, coords, method, couponCode: appliedCoupon, usePoints });
    if (!result.ok) return setError(result.error);
    placed.current = true;
    navigate("/payment-success", { state: { method, total: result.order.total, orderId: result.order.id } });
  }

  return (
    <main className="container page">
      <PageHeader eyebrow="ONE LAST STEP" title="Checkout" subtitle={`Delivering for ${user.name} · ${user.email}`} />
      <div className="split">
        <form className="stack" onSubmit={confirm}>
          <section className="card pad">
            <h3 className="display">1. Delivery details</h3>
            <button type="button" className="btn btn-light" onClick={detectLocation}><i className="bi bi-geo-alt-fill" /> Use my current location</button>
            {locationNote && <p className="note" role="status">{locationNote}</p>}
            <div className="field"><label htmlFor="address">Full delivery address</label>
              <textarea id="address" rows="3" required value={address} onChange={(event) => setAddress(event.target.value)} placeholder="House / flat, street, area, city, PIN code" /></div>
            <div className="field"><label htmlFor="phone">Mobile number</label>
              <input id="phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="10-digit mobile number" /></div>
          </section>

          <section className="card pad">
            <h3 className="display">2. Offers &amp; rewards</h3>
            <div className="row-gap">
              <div className="field grow"><label htmlFor="coupon">Coupon code</label>
                <input id="coupon" value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="FIRST25 or HEALTH10" /></div>
              <button type="button" className="btn btn-light align-end" onClick={applyCoupon}>Apply</button>
            </div>
            {appliedCoupon && (pricing.couponError
              ? <p className="text-bad" role="alert">{pricing.couponError}</p>
              : <p className="text-ok">{appliedCoupon}: {COUPONS[appliedCoupon]?.label}</p>)}
            <label className="check">
              <input type="checkbox" checked={usePoints} disabled={points.balance < POINTS_BLOCK} onChange={(event) => setUsePoints(event.target.checked)} />
              Use reward points ({points.balance} available · every {POINTS_BLOCK} points = ₹{POINTS_BLOCK_VALUE})
            </label>
          </section>

          <section className="card pad">
            <h3 className="display">3. Payment method</h3>
            <div className="options">
              {METHODS.map((name) => (
                <label key={name} className={`option ${method === name ? "selected" : ""}`}>
                  <input type="radio" name="payment" checked={method === name} onChange={() => setMethod(name)} />{name}
                </label>
              ))}
            </div>
            <p className="muted small">Simulated checkout only. No payment gateway is connected and no money is charged.</p>
          </section>

          {error && <p className="alert" role="alert">{error}</p>}
          <button className="btn btn-accent btn-block" disabled={Boolean(pricing.couponError)}>Place order · {inr(pricing.total)}</button>
        </form>

        <aside className="card summary">
          <h3 className="display">Order summary</h3>
          {cartItems.map(({ product, quantity }) => (
            <div className="line" key={product.id}><span>{product.name} × {quantity}</span><b>{inr(product.price * quantity)}</b></div>
          ))}
          <hr />
          <div className="line"><span>Item total</span><span>{inr(pricing.subtotal)}</span></div>
          {pricing.couponDiscount > 0 && <div className="line text-ok"><span>Coupon discount</span><b>− {inr(pricing.couponDiscount)}</b></div>}
          {pricing.pointsDiscount > 0 && <div className="line text-ok"><span>Points ({pricing.pointsUsed})</span><b>− {inr(pricing.pointsDiscount)}</b></div>}
          <div className="line"><span>Delivery</span><b>{pricing.delivery ? inr(pricing.delivery) : "Free"}</b></div>
          <div className="line total"><span>To pay</span><b>{inr(pricing.total)}</b></div>
          <p className="note">You will earn {pricing.pointsEarned} reward points on this order.</p>
        </aside>
      </div>
    </main>
  );
}
