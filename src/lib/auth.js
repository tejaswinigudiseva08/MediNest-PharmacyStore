// Demo-grade client-side auth helpers. A real deployment must verify credentials on a server.
const encoder = new TextEncoder();
const toHex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");

export function makeSalt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return toHex(bytes);
}

export async function hashPassword(password, salt) {
  if (!globalThis.crypto?.subtle) {
    // Insecure-context fallback (plain http on a LAN). Not cryptographically strong.
    let hash = 5381;
    for (const char of `${salt}:${password}`) hash = ((hash << 5) + hash + char.charCodeAt(0)) >>> 0;
    return `fallback-${hash.toString(16)}`;
  }
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: encoder.encode(salt), iterations: 120000, hash: "SHA-256" },
    key,
    256
  );
  return toHex(bits);
}

// Demo admin: admin@medinest.com or any @admin.com address, password "admin123".
const ADMIN_SALT = "medinest-demo-admin";
export const isAdminEmail = (email) => {
  const clean = email.trim().toLowerCase();
  return clean === "admin@medinest.com" || clean.endsWith("@admin.com");
};

export async function verifyAdmin(email, password) {
  if (!isAdminEmail(email)) return false;
  const [given, expected] = await Promise.all([
    hashPassword(password, ADMIN_SALT),
    hashPassword("admin123", ADMIN_SALT),
  ]);
  return given === expected;
}

export function displayNameFromEmail(email) {
  const local = email.split("@")[0].replace(/[._-]+/g, " ");
  return local.replace(/\b\w/g, (letter) => letter.toUpperCase()) || "Store Admin";
}
