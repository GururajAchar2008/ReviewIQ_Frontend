import React from "react";

export default function MetricCard({ label, value, tone = "neutral" }) {
  return (
    <div className="panel metric-card">
      <div className="metric-label">{label}</div>
      <div
        className="metric-value"
        style={{ color: tone === "accent" ? "var(--accent)" : undefined }}
      >
        {value}
      </div>
    </div>
  );
}
