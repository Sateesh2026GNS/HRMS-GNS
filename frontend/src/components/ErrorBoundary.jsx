import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("App error:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            background: "#0f1419",
            color: "#e7edf3",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          <h1 style={{ marginBottom: 16, color: "#ff6b6b" }}>Something went wrong</h1>
          <pre
            style={{
              background: "#1a2332",
              padding: 16,
              borderRadius: 8,
              overflow: "auto",
              maxWidth: 600,
              fontSize: 12,
              color: "#ff7b7b",
            }}
          >
            {this.state.error?.message || String(this.state.error)}
          </pre>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: 24,
              padding: "10px 20px",
              background: "#00d4aa",
              color: "#0f1419",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
