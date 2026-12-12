import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { read, write, remove, accountKey } from "../lib/storage";
import { loadProducts, saveProducts, PLACEHOLDER_IMAGE } from "../lib/catalog";
import { hashPassword, makeSalt, verifyAdmin, isAdminEmail, displayNameFromEmail } from "../lib/auth";
import { computePricing, pointsSummary, tierFor } from "../lib/pricing";
import { newId } from "../lib/format";

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

const emptyAccount = { email: null, cart: {}, wishlist: [], reminders: [] };

function loadAccount(email) {
  if (!email) return emptyAccount;
  return {
    email,
    cart: read(accountKey("cart", email), {}),
    wishlist: read(accountKey("wishlist", email), []),
    reminders: read(accountKey("reminders", email), []),
  };
}

export function StoreProvider({ children }) {
  const navigate = useNavigate();
  const [products, setProducts] = useState(loadProducts);
  const [reviews, setReviews] = useState(() => read("medinest-reviews", {}));
  const [orders, setOrders] = useState(() => read("medinest-orders", []));
  const [prescriptions, setPrescriptions] = useState(() => read("medinest-prescriptions", []));
  const [auditLog, setAuditLog] = useState(() => read("medinest-audit", []));
  const [user, setUser] = useState(() => read("medinest-session", null));
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [pending, setPending] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const accountEmail = user?.role === "user" ? user.email.toLowerCase() : null;
  const [account, setAccount] = useState(() => loadAccount(accountEmail));
  // Derive-state-from-identity: reload the per-customer data the moment the signed-in customer changes.
  if (account.email !== accountEmail) setAccount(loadAccount(accountEmail));

  const isAdmin = user?.role === "admin";
  const isCustomer = user?.role === "user";

  /* ---------- persistence ---------- */
  useEffect(() => {
    if (!saveProducts(products)) notify("Browser storage is full. Use a smaller image or remove unused products.", "error");
  }, [products]);
  useEffect(() => { write("medinest-reviews", reviews); }, [reviews]);
  useEffect(() => { write("medinest-orders", orders); }, [orders]);
  useEffect(() => { write("medinest-prescriptions", prescriptions); }, [prescriptions]);
  useEffect(() => { write("medinest-audit", auditLog.slice(0, 200)); }, [auditLog]);
  useEffect(() => {
    if (user) write("medinest-session", user);
    else remove("medinest-session");
  }, [user]);
  useEffect(() => {
    if (accountEmail && account.email === accountEmail) {
      write(accountKey("cart", accountEmail), account.cart);
      write(accountKey("wishlist", accountEmail), account.wishlist);
      write(accountKey("reminders", accountEmail), account.reminders);
    }
  }, [account, accountEmail]);

  // Drop cart/wishlist entries for products an admin has deleted.
  useEffect(() => {
    const ids = new Set(products.map((product) => product.id));
    setAccount((current) => {
      const cartIds = Object.keys(current.cart);
      const staleCart = cartIds.some((id) => !ids.has(id));
      const staleWish = current.wishlist.some((id) => !ids.has(id));
      if (!staleCart && !staleWish) return current;
      return {
        ...current,
        cart: Object.fromEntries(Object.entries(current.cart).filter(([id]) => ids.has(id))),
        wishlist: current.wishlist.filter((id) => ids.has(id)),
      };
    });
  }, [products]);

  /* ---------- helpers ---------- */
  const notify = useCallback((message, type = "success") => {
    clearTimeout(toastTimer.current);
    setToast({ message, type, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const logAudit = useCallback((action) => {
    setAuditLog((current) => [{ id: newId("A"), at: new Date().toISOString(), actor: user?.email || "system", action }, ...current].slice(0, 200));
  }, [user]);

  /* ---------- auth ---------- */
  function finishLogin(nextUser) {
    setUser(nextUser);
    navigate(nextUser.role === "admin" ? "/admin" : "/home");
  }

  // One sign-in for everyone: the email decides the role (admin@medinest.com or *@admin.com => admin).
  async function signIn({ email, password }) {
    const cleanEmail = email.trim().toLowerCase();

    if (isAdminEmail(cleanEmail)) {
      if (!(await verifyAdmin(cleanEmail, password))) return { ok: false, message: "Email or password is incorrect." };
      finishLogin({ role: "admin", email: cleanEmail, name: displayNameFromEmail(cleanEmail) });
      return { ok: true };
    }

    const users = read("medinest-users", []);
    const found = users.find((entry) => entry.email.toLowerCase() === cleanEmail);
    if (!found) return { ok: false, message: "Email or password is incorrect. Register if you are a new customer." };

    if (found.passwordHash) {
      const hash = await hashPassword(password, found.salt);
      if (hash !== found.passwordHash) return { ok: false, message: "Email or password is incorrect." };
    } else if (found.password === password) {
      // Upgrade accounts created by older versions (plain-text) to a salted hash.
      const salt = makeSalt();
      const passwordHash = await hashPassword(password, salt);
      const upgraded = users.map((entry) => entry.email.toLowerCase() === cleanEmail ? { email: entry.email, name: entry.name, role: "user", salt, passwordHash } : entry);
      write("medinest-users", upgraded);
    } else {
      return { ok: false, message: "Email or password is incorrect." };
    }
    finishLogin({ role: "user", email: found.email, name: found.name });
    return { ok: true };
  }

  async function register({ name, email, password }) {
    const cleanEmail = email.trim().toLowerCase();
    if (isAdminEmail(cleanEmail)) return { ok: false, message: "This email is reserved for admin accounts." };
    const users = read("medinest-users", []);
    if (users.some((entry) => entry.email.toLowerCase() === cleanEmail)) {
      return { ok: false, message: "An account with this email already exists. Please log in." };
    }
    const salt = makeSalt();
    const passwordHash = await hashPassword(password, salt);
    write("medinest-users", [...users, { name: name.trim(), email: cleanEmail, role: "user", salt, passwordHash }]);
    finishLogin({ role: "user", email: cleanEmail, name: name.trim() });
    return { ok: true };
  }

  function logOut() {
    setUser(null);
    setSelectedProduct(null);
    navigate("/login");
  }

  /* ---------- guest actions that resume after login ---------- */
  function requireLogin(action) {
    setPending(action);
    notify("Please sign in to continue.", "info");
    navigate("/login");
  }

  /* ---------- cart & wishlist ---------- */
  function addToCart(productId) {
    if (!user) return requireLogin({ type: "add", productId });
    if (isAdmin) return;
    const product = products.find((item) => item.id === productId);
    if (!product || product.stock <= 0) return;
    setAccount((current) => {
      const nextQty = Math.min((current.cart[productId] || 0) + 1, product.stock);
      return { ...current, cart: { ...current.cart, [productId]: nextQty } };
    });
    notify(`${product.name} added to cart`);
  }

  function setCartQuantity(productId, quantity) {
    const product = products.find((item) => item.id === productId);
    setAccount((current) => {
      const cart = { ...current.cart };
      if (quantity <= 0 || !product) delete cart[productId];
      else cart[productId] = Math.min(quantity, product.stock);
      return { ...current, cart };
    });
  }

  function toggleWishlist(productId) {
    if (!user) return requireLogin({ type: "wishlist", productId });
    if (isAdmin) return;
    setAccount((current) => ({
      ...current,
      wishlist: current.wishlist.includes(productId)
        ? current.wishlist.filter((id) => id !== productId)
        : [...current.wishlist, productId],
    }));
  }

  useEffect(() => {
    if (!isCustomer || !pending) return;
    if (pending.type === "add") addToCart(pending.productId);
    if (pending.type === "wishlist") toggleWishlist(pending.productId);
    if (pending.type === "review") {
      const product = products.find((item) => item.id === pending.productId);
      if (product) setSelectedProduct(product);
      navigate("/products");
    }
    setPending(null);
  }, [isCustomer, pending]);

  /* ---------- reviews ---------- */
  function submitReview(productId, details) {
    if (!user) return requireLogin({ type: "review", productId });
    setReviews((current) => ({
      ...current,
      [productId]: [...(current[productId] || []), { ...details, name: user.name, email: user.email, id: newId("R") }],
    }));
  }

  /* ---------- orders ---------- */
  const myOrders = useMemo(() => orders.filter((order) => order.email === user?.email), [orders, user]);
  const points = useMemo(() => pointsSummary(myOrders), [myOrders]);
  const tier = useMemo(() => tierFor(points.earned), [points]);

  const cartItems = useMemo(
    () => Object.entries(account.cart)
      .map(([id, quantity]) => ({ product: products.find((product) => product.id === id), quantity }))
      .filter((item) => item.product),
    [account.cart, products]
  );
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  function priceCart({ couponCode, usePoints }) {
    return computePricing({
      items: cartItems, couponCode, usePoints,
      availablePoints: points.balance, isFirstOrder: myOrders.length === 0, tierName: tier.name,
    });
  }

  function placeOrder({ address, coords, method, phone, couponCode, usePoints }) {
    if (!isCustomer) return { ok: false, error: "Please sign in as a customer." };
    if (!cartItems.length) return { ok: false, error: "Your cart is empty." };

    const problem = cartItems.find((item) => item.quantity > item.product.stock);
    if (problem) {
      setCartQuantity(problem.product.id, problem.product.stock);
      return { ok: false, error: `Only ${problem.product.stock} unit(s) of ${problem.product.name} are available now. We updated your cart.` };
    }

    const pricing = priceCart({ couponCode, usePoints });
    if (pricing.couponError) return { ok: false, error: pricing.couponError };

    const createdAt = new Date().toISOString();
    const order = {
      id: newId("MN"), email: user.email, customerName: user.name, status: "Placed", createdAt,
      history: [{ status: "Placed", at: createdAt }],
      items: cartItems.map((item) => ({ p: { id: item.product.id, name: item.product.name, price: item.product.price, category: item.product.category }, qty: item.quantity })),
      address, coords: coords || null, phone: phone || "", method,
      couponCode: pricing.couponDiscount ? couponCode.trim().toUpperCase() : "",
      subtotal: pricing.subtotal, couponDiscount: pricing.couponDiscount, pointsDiscount: pricing.pointsDiscount,
      pointsUsed: pricing.pointsUsed, pointsEarned: pricing.pointsEarned, delivery: pricing.delivery, total: pricing.total,
    };

    setOrders((current) => [order, ...current]);
    setProducts((current) => current.map((product) => {
      const line = order.items.find((item) => item.p.id === product.id);
      return line ? { ...product, stock: Math.max(0, product.stock - line.qty) } : product;
    }));
    setAccount((current) => ({ ...current, cart: {} }));
    return { ok: true, order };
  }

  function updateOrderStatus(orderId, status) {
    setOrders((current) => current.map((order) => order.id === orderId
      ? { ...order, status, history: [...(order.history || []), { status, at: new Date().toISOString() }] }
      : order));
    logAudit(`Order ${orderId} marked ${status}`);
  }

  /* ---------- admin: catalogue ---------- */
  function saveProduct(form, editingId) {
    const fields = { name: form.name.trim(), category: form.category, description: form.description.trim(), price: Number(form.price), stock: Number(form.stock) };
    if (editingId) {
      setProducts((current) => current.map((product) => product.id === editingId ? { ...product, ...fields, image: form.image || product.image } : product));
      logAudit(`Updated product "${fields.name}"`);
    } else {
      setProducts((current) => [{ ...fields, id: `custom-${Date.now()}`, image: form.image || PLACEHOLDER_IMAGE, fallbackImage: PLACEHOLDER_IMAGE, rating: 0, reviews: 0, reviewText: [] }, ...current]);
      logAudit(`Added product "${fields.name}"`);
    }
    notify(editingId ? "Product updated" : "Product added");
  }

  function deleteProduct(productId) {
    const product = products.find((item) => item.id === productId);
    setProducts((current) => current.filter((item) => item.id !== productId));
    if (product) logAudit(`Deleted product "${product.name}"`);
  }

  function restockProduct(productId, amount) {
    const product = products.find((item) => item.id === productId);
    setProducts((current) => current.map((item) => item.id === productId ? { ...item, stock: item.stock + amount } : item));
    if (product) logAudit(`Restocked "${product.name}" +${amount}`);
  }

  /* ---------- prescriptions ---------- */
  function submitPrescription({ fileName, fileType, dataUrl, note }) {
    const entry = { id: newId("RX"), email: user.email, customerName: user.name, fileName, fileType, dataUrl, note, status: "Pending", createdAt: new Date().toISOString() };
    setPrescriptions((current) => [entry, ...current]);
    notify("Prescription uploaded. A pharmacist will review it soon.");
  }

  function reviewPrescription(id, status, reviewNote) {
    setPrescriptions((current) => current.map((item) => item.id === id ? { ...item, status, reviewNote, reviewedAt: new Date().toISOString() } : item));
    logAudit(`Prescription ${id} ${status.toLowerCase()}`);
  }

  /* ---------- health reminders ---------- */
  const todayKey = () => new Date().toLocaleDateString("en-CA"); // local YYYY-MM-DD

  function addReminder({ medicine, time, dose }) {
    setAccount((current) => ({ ...current, reminders: [...current.reminders, { id: newId("M"), medicine, time, dose, takenOn: [] }] }));
  }

  function toggleReminderTaken(id) {
    const today = todayKey();
    setAccount((current) => ({
      ...current,
      reminders: current.reminders.map((item) => item.id !== id ? item : {
        ...item,
        takenOn: item.takenOn.includes(today) ? item.takenOn.filter((day) => day !== today) : [...item.takenOn, today],
      }),
    }));
  }

  function removeReminder(id) {
    setAccount((current) => ({ ...current, reminders: current.reminders.filter((item) => item.id !== id) }));
  }

  const value = {
    user, isAdmin, isCustomer, signIn, register, logOut,
    products, reviews, orders, myOrders, prescriptions, auditLog,
    cart: account.cart, cartItems, cartCount, wishlist: account.wishlist, reminders: account.reminders,
    points, tier, priceCart,
    addToCart, setCartQuantity, toggleWishlist, submitReview, placeOrder, updateOrderStatus,
    saveProduct, deleteProduct, restockProduct, submitPrescription, reviewPrescription,
    addReminder, toggleReminderTaken, removeReminder, todayKey,
    selectedProduct, setSelectedProduct, toast, notify,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
