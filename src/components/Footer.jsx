import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="logo logo-light">Medi<span>Nest</span></div>
          <p>Everyday healthcare essentials, delivered with care. Prescription medicines are dispensed only against a valid prescription.</p>
        </div>
        <div><h4>Shop</h4><Link to="/products">All products</Link><Link to="/home#categories">Categories</Link><Link to="/wishlist">Wishlist</Link></div>
        <div><h4>Account</h4><Link to="/orders">My orders</Link><Link to="/prescriptions">Prescriptions</Link><Link to="/rewards">Rewards</Link></div>
        <div><h4>Help</h4><a href="mailto:hello@medinest.demo">Contact us</a><Link to="/cart">Your cart</Link><Link to="/login">Sign in</Link></div>
      </div>
      <div className="container footer-bottom">© 2026 MediNest. Learning project demo — not a real pharmacy. No real payments are processed.</div>
    </footer>
  );
}
