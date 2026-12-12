import { useStore } from "../context/StoreContext";
import { formatDate } from "../lib/format";

export default function AuditPanel() {
  const { auditLog } = useStore();
  return (
    <>
      <h1 className="display">Audit log</h1>
      <div className="card pad">
        {auditLog.length ? (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>When</th><th>Who</th><th>Action</th></tr></thead>
              <tbody>{auditLog.map((entry) => <tr key={entry.id}><td>{formatDate(entry.at)}</td><td>{entry.actor}</td><td>{entry.action}</td></tr>)}</tbody>
            </table>
          </div>
        ) : <p className="muted">Admin actions such as status changes and stock edits are recorded here.</p>}
      </div>
    </>
  );
}
