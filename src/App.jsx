import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductModal from "./components/ProductModal";
import Toast from "./components/Toast";
import RequireRole from "./components/RequireRole";
import { useStore } from "./context/StoreContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import PaymentSuccess from "./pages/PaymentSuccess";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import Prescriptions from "./pages/Prescriptions";
import Health from "./pages/Health";
import Rewards from "./pages/Rewards";
import AdminDashboard from "./admin/AdminDashboard";

export default function App() {
  const { user } = useStore();
  const home = user?.role === "admin" ? "/admin" : "/home";
  const customer = (page) => <RequireRole role="user">{page}</RequireRole>;

  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to={home} replace />} />
        <Route path="/login" element={user ? <Navigate to={home} replace /> : <Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/wishlist" element={customer(<Wishlist />)} />
        <Route path="/cart" element={customer(<Cart />)} />
        <Route path="/checkout" element={customer(<Checkout />)} />
        <Route path="/payment-success" element={customer(<PaymentSuccess />)} />
        <Route path="/orders" element={customer(<Orders />)} />
        <Route path="/orders/:orderId" element={customer(<OrderDetail />)} />
        <Route path="/prescriptions" element={customer(<Prescriptions />)} />
        <Route path="/health" element={customer(<Health />)} />
        <Route path="/rewards" element={customer(<Rewards />)} />
        <Route path="/admin" element={<RequireRole role="admin"><AdminDashboard /></RequireRole>} />
        <Route path="*" element={<Navigate to={user ? home : "/login"} replace />} />
      </Routes>
      <Footer />
      <ProductModal />
      <Toast />
    </div>
  );
}
