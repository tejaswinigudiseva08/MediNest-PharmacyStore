import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { ORDER_STAGES } from "../components/OrderTimeline";
import { formatDate, inr } from "../lib/format";

export default function OrdersPanel() {
  const { orders, updateOrderStatus } = useStore();
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? orders : orders.filter((order) => order.status === filter);

  return (
    <>
      <div className="page-head">
        <h1 className="display">Orders</h1>
        <div className="field inline"><label htmlFor="status-filter">Status</label>
          <select id="status-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>
            {["All", ...ORDER_STAGES].map((item) => <option key={item}>{item}</option>)}
          </select></div>
      </div>
      <div className="card pad">
        {shown.length ? (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Order</th><th>Customer</th><th>Placed</th><th>Items</th><th className="num">Total</th><th>Status</th></tr></thead>
              <tbody>
                {shown.map((order) => (
                  <tr key={order.id}>
                    <td><b>{order.id}</b></td>
                    <td>{order.customerName}<small className="muted block">{order.email}</small></td>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>{order.items.map((item) => `${item.p.name} × ${item.qty}`).join(", ")}</td>
                    <td className="num">{inr(order.total)}</td>
                    <td>
                      <label className="sr-only" htmlFor={`st-${order.id}`}>Status for {order.id}</label>
                      <select id={`st-${order.id}`} value={order.status} onChange={(event) => updateOrderStatus(order.id, event.target.value)}>
                        {ORDER_STAGES.map((stage) => <option key={stage}>{stage}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="muted">No orders to show yet. New orders appear here.</p>}
      </div>
    </>
  );
}
