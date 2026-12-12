import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useStore } from "../context/StoreContext";
import { COUPONS, POINTS_BLOCK, POINTS_BLOCK_VALUE, TIERS } from "../lib/pricing";
import { formatDate } from "../lib/format";

export default function Rewards() {
  const { points, tier, myOrders } = useStore();
  const next = TIERS.find((item) => item.from > points.earned);
  const progress = next ? Math.min(100, Math.round((points.earned / next.from) * 100)) : 100;
  const history = myOrders.filter((order) => order.pointsEarned || order.pointsUsed);

  return (
    <main className="container page">
      <PageHeader eyebrow="MEDINEST REWARDS" title="Your rewards" subtitle="Earn 1 point for every ₹10 you spend." />
      <div className="split">
        <section className="stack">
          <div className="card pad reward-hero">
            <span className="tag tag-gold">{tier.name.toUpperCase()}</span>
            <div className="big-number">{points.balance}<small> points</small></div>
            <p>Worth ₹{Math.floor(points.balance / POINTS_BLOCK) * POINTS_BLOCK_VALUE} at checkout ({POINTS_BLOCK} points = ₹{POINTS_BLOCK_VALUE}).</p>
            <div className="progress" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${progress}%` }} /></div>
            <small>{next ? `${next.from - points.earned} more points to reach ${next.name}` : "You are at the highest tier."}</small>
          </div>
          <div className="card pad">
            <h3 className="display">Tier benefits</h3>
            <ul className="plain">{TIERS.map((item) => <li key={item.name}><b>{item.name}</b> — from {item.from} points · {item.perk}</li>)}</ul>
          </div>
          <div className="card pad">
            <h3 className="display">Points history</h3>
            {history.length ? history.map((order) => (
              <div className="between row-line" key={order.id}>
                <span>{order.id}<small className="muted block">{formatDate(order.createdAt)}</small></span>
                <span>{order.pointsEarned ? <b className="text-ok">+{order.pointsEarned}</b> : null} {order.pointsUsed ? <b className="text-bad">−{order.pointsUsed}</b> : null}</span>
              </div>
            )) : <p className="muted">No activity yet. <Link to="/products">Start shopping</Link></p>}
          </div>
        </section>
        <aside className="card pad">
          <h3 className="display">Coupons</h3>
          {Object.entries(COUPONS).map(([code, coupon]) => (
            <div className="coupon" key={code}><b>{code}</b><small>{coupon.label}</small></div>
          ))}
          <p className="muted small">Apply coupon codes at checkout.</p>
        </aside>
      </div>
    </main>
  );
}
