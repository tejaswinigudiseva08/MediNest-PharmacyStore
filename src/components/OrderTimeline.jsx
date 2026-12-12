export const ORDER_STAGES = ["Placed", "Packed", "Shipped", "Delivered"];

export default function OrderTimeline({ status, history = [] }) {
  const current = Math.max(0, ORDER_STAGES.indexOf(status));
  return (
    <ol className="timeline" aria-label="Order progress">
      {ORDER_STAGES.map((stage, index) => {
        const entry = [...history].reverse().find((item) => item.status === stage);
        return (
          <li key={stage} className={index <= current ? "done" : ""} aria-current={index === current ? "step" : undefined}>
            <span className="dot">{index < current || status === "Delivered" ? "✓" : index + 1}</span>
            <b>{stage}</b>
            {entry && <small>{new Date(entry.at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</small>}
          </li>
        );
      })}
    </ol>
  );
}
