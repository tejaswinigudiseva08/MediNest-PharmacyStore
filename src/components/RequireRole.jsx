import { Navigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";

// Client-side route guard. Real authorisation must also be enforced by a server.
export default function RequireRole({ role, children }) {
  const { user } = useStore();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={user.role === "admin" ? "/admin" : "/home"} replace />;
  return children;
}
