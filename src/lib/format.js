export const inr = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

export function newId(prefix) {
  const random = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `${prefix}${Date.now().toString(36).toUpperCase().slice(-6)}${random}`;
}

export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "";
