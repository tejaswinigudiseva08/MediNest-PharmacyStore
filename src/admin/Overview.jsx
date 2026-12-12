import { useStore } from "../context/StoreContext";
import { inr } from "../lib/format";
import { ORDER_STAGES } from "../components/OrderTimeline";

const LOW_STOCK = 5;

export default function Overview({ goTo }) {
  const { products, orders, prescriptions, restockProduct } = useStore();
  const revenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const open = orders.filter((order) => order.status !== "Delivered").length;
  const pendingRx = prescriptions.filter((item) => item.status === "Pending").length;
  const lowStock = products.filter((product) => product.stock < LOW_STOCK).sort((a, b) => a.stock - b.stock);
  const counts = ORDER_STAGES.map((stage) => ({ stage, count: orders.filter((order) => order.status === stage).length }));
  const peak = Math.max(1, ...counts.map((item) => item.count));

  return (
    <>
      <h1 className="display">Overview</h1>
      <div className="stats">
        <div className="card stat"><span>Total revenue</span><b>{inr(revenue)}</b></div>
        <div className="card stat"><span>Open orders</span><b>{open}</b></div>
        <button className="card stat stat-btn" onClick={() => goTo("prescriptions")}><span>Rx awaiting review</span><b>{pendingRx}</b></button>
        <div className="card stat stat-warn"><span>Low or out of stock</span><b>{lowStock.length}</b></div>
      </div>

      <div className="split even">
        <section className="card pad">
          <h3 className="display">Order pipeline</h3>
          <div className="bars" role="img" aria-label={counts.map((item) => `${item.stage}: ${item.count}`).join(", ")}>
            {counts.map((item) => (
              <div key={item.stage} className="bar-col">
                <b>{item.count}</b>
                <div className="bar" style={{ height: `${Math.max(6, (item.count / peak) * 140)}px` }} />
                <small>{item.stage}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="card pad">
          <h3 className="display">Reorder soon</h3>
          {lowStock.length ? lowStock.slice(0, 8).map((product) => (
            <div className="between row-line" key={product.id}>
              <span>{product.name}<small className={`block ${product.stock === 0 ? "text-bad" : "text-warn"}`}>{product.stock === 0 ? "Out of stock" : `${product.stock} left`}</small></span>
              <button className="btn btn-light btn-sm" onClick={() => restockProduct(product.id, 10)}>+10 units</button>
            </div>
          )) : <p className="muted">All products are comfortably stocked.</p>}
        </section>
      </div>
    </>
  );
}
