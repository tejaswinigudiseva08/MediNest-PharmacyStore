import { useState } from "react";
import { useStore } from "../context/StoreContext";
import Overview from "./Overview";
import OrdersPanel from "./OrdersPanel";
import ProductsPanel from "./ProductsPanel";
import PrescriptionsPanel from "./PrescriptionsPanel";
import AuditPanel from "./AuditPanel";

const TABS = [
  { id: "overview", label: "Overview", icon: "bi-speedometer2" },
  { id: "orders", label: "Orders", icon: "bi-receipt" },
  { id: "products", label: "Inventory", icon: "bi-box-seam" },
  { id: "prescriptions", label: "Prescriptions", icon: "bi-file-earmark-medical" },
  { id: "audit", label: "Audit log", icon: "bi-journal-text" },
];

export default function AdminDashboard() {
  const { user, prescriptions } = useStore();
  const [tab, setTab] = useState("overview");
  const pendingRx = prescriptions.filter((item) => item.status === "Pending").length;

  return (
    <main className="admin">
      <aside className="admin-side">
        <div className="logo logo-light">Medi<span>Nest</span> <small>Admin</small></div>
        <nav aria-label="Admin sections">
          {TABS.map((item) => (
            <button key={item.id} className={tab === item.id ? "on" : ""} aria-current={tab === item.id ? "page" : undefined} onClick={() => setTab(item.id)}>
              <i className={`bi ${item.icon}`} /> {item.label}
              {item.id === "prescriptions" && pendingRx > 0 && <span className="pill">{pendingRx}</span>}
            </button>
          ))}
        </nav>
        <small className="admin-user">Signed in as {user.email}</small>
      </aside>
      <section className="admin-main">
        {tab === "overview" && <Overview goTo={setTab} />}
        {tab === "orders" && <OrdersPanel />}
        {tab === "products" && <ProductsPanel />}
        {tab === "prescriptions" && <PrescriptionsPanel />}
        {tab === "audit" && <AuditPanel />}
      </section>
    </main>
  );
}
