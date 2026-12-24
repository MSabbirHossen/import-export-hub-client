import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="wrap page">
        <h1 className="title">This page stopped working</h1>
        <p className="mt-3 text-muted">
          Reload to try again. Nothing you already saved is lost.
        </p>
        <button
          type="button"
          className="btn btn-primary mt-6"
          onClick={() => window.location.reload()}
        >
          Reload
        </button>
      </main>
    );
  }
}
