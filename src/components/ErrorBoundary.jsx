import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("MediNest crashed:", error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="empty" role="alert" style={{ margin: "80px auto", maxWidth: 520 }}>
        <i className="bi bi-exclamation-triangle" />
        <h2>Something went wrong</h2>
        <p>The page hit an unexpected problem. Your saved data is safe.</p>
        <button className="btn btn-primary" onClick={() => window.location.assign("/home")}>Back to home</button>
      </main>
    );
  }
}
