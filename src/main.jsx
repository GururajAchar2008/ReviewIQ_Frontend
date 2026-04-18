import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

class TopErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("Top-level render error:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <main style={{ padding: 24 }}>
          <div className="panel">
            <h3>Application Error</h3>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>
              The application failed to render. Try reloading the page.
            </p>
            <pre style={{ whiteSpace: "pre-wrap", marginTop: 12 }}>
              {String(this.state.error)}
            </pre>
            <div style={{ marginTop: 12 }}>
              <button
                type="button"
                className="button"
                onClick={() => window.location.reload()}
              >
                Reload
              </button>
            </div>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TopErrorBoundary>
      <App />
    </TopErrorBoundary>
  </React.StrictMode>,
);
