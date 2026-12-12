import { Link, useLocation } from "react-router-dom";
import { inr } from "../lib/format";

export default function PaymentSuccess() {
  const { state } = useLocation();
  return (
    <main className="container page center">
      <div className="card pad success">
        <div className="tick"><i className="bi bi-check-lg" /></div>
        <span className="eyebrow">DEMO ORDER CONFIRMED</span>
        <h1 className="display">Order placed!</h1>
        <p className="muted">Thank you for choosing MediNest. This is a simulated transaction and no money was charged.</p>
        <dl className="facts">
          <div><dt>Order ID</dt><dd>{state?.orderId || "—"}</dd></div>
          <div><dt>Payment</dt><dd>{state?.method || "Demo payment"}</dd></div>
          <div><dt>Total</dt><dd>{inr(state?.total)}</dd></div>
        </dl>
        <div className="row-gap center-row">
          {state?.orderId && <Link to={`/orders/${state.orderId}`} className="btn btn-primary">Track order</Link>}
          <Link to="/products" className="btn btn-light">Continue shopping</Link>
        </div>
      </div>
    </main>
  );
}
