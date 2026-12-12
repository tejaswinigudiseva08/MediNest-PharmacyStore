import { useStore } from "../context/StoreContext";

export default function Toast() {
  const { toast } = useStore();
  return (
    <div className="toast-region" aria-live="polite" role="status">
      {toast && <div key={toast.id} className={`toast toast-${toast.type}`}>{toast.message}</div>}
    </div>
  );
}
