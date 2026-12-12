import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import OrderTimeline from "../components/OrderTimeline";
import PageHeader from "../components/PageHeader";
import { useStore } from "../context/StoreContext";
import { formatDate, inr } from "../lib/format";

export default function Orders() {
  const { myOrders } = useStore();
  return (
    <main className="container page">
      <PageHeader eyebrow="YOUR MEDINEST JOURNEY" title="My orders" subtitle="Follow the progress of your orders." />
      {!myOrders.length ? (
        <EmptyState icon="bi-box-seam" title="No orders yet" text="Your placed orders will appear here." actionLabel="Explore products" />
      ) : (
        <div className="stack">
          {myOrders.map((order) => (
            <article className="card pad" key={order.id}>
              <div className="between">
                <div><span className="eyebrow">ORDER {order.id}</span><h3 className="display">{inr(order.total)}</h3></div>
                <span className="badge badge-info">{order.status}</span>
              </div>
              <p className="muted small">{formatDate(order.createdAt)} · {order.items.length} product line(s)</p>
              <OrderTimeline status={order.status} history={order.history} />
              <p className="muted small">{order.items.map((item) => `${item.p.name} × ${item.qty}`).join(" · ")}</p>
              <Link className="btn btn-light btn-sm" to={`/orders/${order.id}`}>View details &amp; invoice</Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
