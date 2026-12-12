import { useState } from "react";
import { useStore } from "../context/StoreContext";

export default function Login() {
  const { signIn, register } = useStore();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isRegister = mode === "register";

  function switchMode(next) {
    setMode(next); setError(""); setName(""); setEmail(""); setPassword(""); setConfirm("");
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (isRegister) {
      if (password.length < 6) return setError("Use a password with at least 6 characters.");
      if (password !== confirm) return setError("Passwords do not match.");
    }
    setBusy(true);
    const result = isRegister
      ? await register({ name, email, password })
      : await signIn({ email, password });
    setBusy(false);
    if (!result.ok) setError(result.message);
  }

  return (
    <main className="auth">
      <section className="auth-brand">
        <div className="logo logo-light">Medi<span>Nest</span></div>
        <div>
          <h1 className="display">Your health,<br />handled.</h1>
          <p>Order medicines, track deliveries and manage refills for the whole family.</p>
          <ul>
            <li><i className="bi bi-check2-circle" /> Pharmacist-verified prescriptions</li>
            <li><i className="bi bi-check2-circle" /> Live order tracking</li>
            <li><i className="bi bi-check2-circle" /> Printable invoices and reward points</li>
          </ul>
        </div>
        <small>Drug Licence No. 123/MN/TG/24/RW</small>
      </section>

      <section className="auth-form">
        <form onSubmit={submit} noValidate={false}>
          <h2 className="display">{isRegister ? "Create your account" : "Welcome back"}</h2>
          <p className="muted">{isRegister ? "Register with your email to keep your cart and wishlist private." : "Sign in with your email."}</p>

          {isRegister && <div className="field"><label htmlFor="name">Full name</label><input id="name" required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" /></div>}
          <div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" autoComplete="email" /></div>
          <div className="field"><label htmlFor="password">Password</label><input id="password" type="password" required minLength={isRegister ? 6 : 1} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={isRegister ? "new-password" : "current-password"} /></div>
          {isRegister && <div className="field"><label htmlFor="confirm">Confirm password</label><input id="confirm" type="password" required value={confirm} onChange={(event) => setConfirm(event.target.value)} autoComplete="new-password" /></div>}

          {error && <p className="alert" role="alert">{error}</p>}
          <button className="btn btn-primary btn-block" disabled={busy}>{busy ? "Please wait…" : isRegister ? "Create customer account" : "Sign in"}</button>

          <p className="muted center-text">
            {isRegister ? "Already have an account?" : "New to MediNest?"}{" "}
            <button type="button" className="link" onClick={() => switchMode(isRegister ? "login" : "register")}>{isRegister ? "Log in" : "Create an account"}</button>
          </p>
          <small className="muted block">Demo only: accounts live in this browser. Passwords are salted and hashed, but there is no server, email verification or real authorisation.</small>
        </form>
      </section>
    </main>
  );
}
