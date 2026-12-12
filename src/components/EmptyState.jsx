import { Link } from "react-router-dom";

export default function EmptyState({ icon = "bi-bag", title, text, actionLabel, to = "/products" }) {
  return (
    <div className="empty">
      <i className={`bi ${icon}`} />
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {actionLabel && <Link to={to} className="btn btn-primary">{actionLabel}</Link>}
    </div>
  );
}
