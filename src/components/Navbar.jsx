import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { categories } from "../data/products";

export default function Navbar() {
  const { user, isAdmin, isCustomer, cartCount, wishlist, logOut } = useStore();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const close = (event) => { if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false); };
    const onKey = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function search(event) {
    event.preventDefault();
    navigate(`/products?search=${encodeURIComponent(query.trim())}`);
  }

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>Licensed pharmacy · Drug Licence No.123/MN/TG/24/RW</span>
          <span>Free delivery above ₹499 · Pharmacist helpline 24/7</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-main">
          <Link to="/home" className="logo" aria-label="MediNest home">Medi<span>Nest</span></Link>

          <form className="search" onSubmit={search} role="search">
            <input aria-label="Search medicines" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search medicines and health products" />
            <button type="submit" aria-label="Search"><i className="bi bi-search" /></button>
          </form>

          <div className="header-actions">
            {!isAdmin && (
              <>
                <Link className="icon-link" to="/wishlist" aria-label={`Wishlist, ${wishlist.length} items`}><i className="bi bi-heart" /><span className="count">{wishlist.length}</span></Link>
                <Link className="icon-link" to="/cart" aria-label={`Cart, ${cartCount} items`}><i className="bi bi-cart3" /><span className="count">{cartCount}</span></Link>
              </>
            )}
            {user ? (
              <div className="account" ref={menuRef}>
                <button className="btn btn-light" aria-haspopup="true" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
                  <i className="bi bi-person-circle" /> {user.name.split(" ")[0]} <i className="bi bi-chevron-down" />
                </button>
                {menuOpen && (
                  <div className="menu" onClick={() => setMenuOpen(false)}>
                    {isCustomer && <>
                      <Link to="/orders"><i className="bi bi-box-seam" /> My orders</Link>
                      <Link to="/prescriptions"><i className="bi bi-file-earmark-medical" /> Prescriptions</Link>
                      <Link to="/health"><i className="bi bi-clipboard2-pulse" /> Health dashboard</Link>
                      <Link to="/rewards"><i className="bi bi-gift" /> Rewards</Link>
                    </>}
                    {isAdmin && <Link to="/admin"><i className="bi bi-speedometer2" /> Admin dashboard</Link>}
                    <button onClick={logOut}><i className="bi bi-box-arrow-right" /> Log out</button>
                  </div>
                )}
              </div>
            ) : (
              <Link className="btn btn-primary" to="/login">Sign in</Link>
            )}
          </div>
        </div>

        <nav className="container category-nav" aria-label="Main">
          <NavLink to="/home">Home</NavLink>
          <NavLink to="/products" end>All products</NavLink>
          {categories.map((category) => (
            <Link key={category.name} to={`/products?category=${encodeURIComponent(category.name)}`}>{category.name}</Link>
          ))}
          {isCustomer && <NavLink to="/prescriptions" className="accent-link">Upload Rx</NavLink>}
        </nav>
      </header>
    </>
  );
}
