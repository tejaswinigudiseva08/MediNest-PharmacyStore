import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import EmptyState from "../components/EmptyState";
import { useStore } from "../context/StoreContext";

export default function Health() {
  const { user, reminders, addReminder, toggleReminderTaken, removeReminder, todayKey, myOrders, products, addToCart } = useStore();
  const [form, setForm] = useState({ medicine: "", time: "08:00", dose: "" });
  const today = todayKey();
  const sorted = [...reminders].sort((a, b) => a.time.localeCompare(b.time));
  const takenCount = sorted.filter((item) => item.takenOn.includes(today)).length;

  // Most recently ordered products that are still available, for one-tap refills.
  const refills = useMemo(() => {
    const seen = new Set();
    const result = [];
    for (const order of myOrders) {
      for (const item of order.items) {
        const product = products.find((entry) => entry.id === item.p.id);
        if (product && !seen.has(product.id)) { seen.add(product.id); result.push({ product, date: order.createdAt }); }
      }
    }
    return result.slice(0, 6);
  }, [myOrders, products]);

  function submit(event) {
    event.preventDefault();
    if (!form.medicine.trim()) return;
    addReminder({ ...form, medicine: form.medicine.trim(), dose: form.dose.trim() });
    setForm({ medicine: "", time: "08:00", dose: "" });
  }

  return (
    <main className="container page">
      <PageHeader eyebrow="YOUR CARE PLAN" title="Health dashboard" subtitle={`Hello ${user.name.split(" ")[0]}. ${sorted.length ? `${takenCount} of ${sorted.length} doses taken today.` : "Add your first reminder below."}`} />
      <div className="split">
        <section className="card pad">
          <h3 className="display">Today’s doses</h3>
          {!sorted.length ? <EmptyState icon="bi-alarm" title="No reminders yet" text="Add medicines to build a daily schedule." /> : (
            <ul className="reminders">
              {sorted.map((item) => {
                const taken = item.takenOn.includes(today);
                return (
                  <li key={item.id} className={taken ? "taken" : ""}>
                    <button className="check-btn" aria-pressed={taken} aria-label={`Mark ${item.medicine} ${taken ? "not taken" : "taken"}`} onClick={() => toggleReminderTaken(item.id)}>
                      <i className={`bi ${taken ? "bi-check-circle-fill" : "bi-circle"}`} />
                    </button>
                    <div className="grow"><b>{item.medicine}</b><small className="muted block">{item.time}{item.dose && ` · ${item.dose}`}</small></div>
                    <button className="icon-btn" aria-label={`Delete reminder for ${item.medicine}`} onClick={() => removeReminder(item.id)}><i className="bi bi-trash" /></button>
                  </li>
                );
              })}
            </ul>
          )}
          <h3 className="display spaced">Reorder your usuals</h3>
          {refills.length ? (
            <div className="stack">
              {refills.map(({ product }) => (
                <div className="between" key={product.id}>
                  <span>{product.name}</span>
                  <button className="btn btn-light btn-sm" disabled={product.stock <= 0} onClick={() => addToCart(product.id)}>{product.stock <= 0 ? "Out of stock" : "Add to cart"}</button>
                </div>
              ))}
            </div>
          ) : <p className="muted">Products you order will appear here for quick refills. <Link to="/products">Browse products</Link></p>}
        </section>

        <form className="card pad" onSubmit={submit}>
          <h3 className="display">Add a reminder</h3>
          <div className="field"><label htmlFor="med">Medicine</label><input id="med" required value={form.medicine} onChange={(event) => setForm({ ...form, medicine: event.target.value })} placeholder="e.g. Vitamin D3" /></div>
          <div className="field"><label htmlFor="time">Time</label><input id="time" type="time" required value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} /></div>
          <div className="field"><label htmlFor="dose">Dose (optional)</label><input id="dose" value={form.dose} onChange={(event) => setForm({ ...form, dose: event.target.value })} placeholder="e.g. 1 capsule after food" /></div>
          <button className="btn btn-primary btn-block">Add reminder</button>
          <p className="muted small">Reminders are tracked here only. This is not medical advice; follow your doctor’s instructions.</p>
        </form>
      </div>
    </main>
  );
}
