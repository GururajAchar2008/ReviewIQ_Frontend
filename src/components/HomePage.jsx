import React from "react";
import Logo from "./Logo";
import Badge from "./Badge";
import Sparkline from "./Sparkline";

export default function HomePage({ onNavigate, analysis }) {
  return (
    <main
      className="page home-page"
      style={{ maxWidth: "900px", margin: "80px auto", textAlign: "center" }}
    >
      <section
        className="substack"
        style={{ alignItems: "center", gap: "24px" }}
      >
        <Logo size={64} />
        <h1 style={{ fontSize: "3.5rem", letterSpacing: "-0.04em" }}>
          Turn messy reviews into clear decisions.
        </h1>
        <p style={{ fontSize: "1.25rem", maxWidth: "600px", margin: "0 auto" }}>
          ReviewIQ uses AI to cluster customer feedback into actionable roadmap
          items. Stop guessing and start fixing what matters most.
        </p>

        <div
          className="button-row"
          style={{ marginTop: "16px", justifyContent: "center" }}
        >
          <button
            type="button"
            className="button button-primary"
            style={{ padding: "14px 32px", fontSize: "1.1rem" }}
            onClick={() => onNavigate("csv")}
          >
            Analyze CSV Data
          </button>
          <button
            type="button"
            className="button"
            style={{ padding: "14px 32px", fontSize: "1.1rem" }}
            onClick={() => onNavigate("url")}
          >
            Analyze Public URL
          </button>
        </div>
      </section>

      <section
        className="grid-3"
        style={{ marginTop: "80px", textAlign: "left" }}
      >
        <div className="panel metric-card">
          <Badge tone="accent">Simple</Badge>
          <h4 style={{ marginTop: "12px" }}>Upload & Go</h4>
          <p style={{ fontSize: "0.9rem", marginTop: "4px" }}>
            No complex setup. Just paste your reviews and get results in
            seconds.
          </p>
          <div style={{ marginTop: 12 }}>
            <Sparkline
              values={
                (analysis?.timeline?.totals &&
                  analysis.timeline.totals.slice(-12)) ||
                (analysis?.issues &&
                  analysis.issues
                    .slice(0, 12)
                    .map((i) => i.impact_score || 0)) ||
                []
              }
              width={260}
              height={48}
            />
          </div>
        </div>
        <div className="panel metric-card">
          <Badge tone="accent">Smart</Badge>
          <h4 style={{ marginTop: "12px" }}>AI-Powered</h4>
          <p style={{ fontSize: "0.9rem", marginTop: "4px" }}>
            Advanced NLP detects sentiment, features, and root causes
            automatically.
          </p>
          <div style={{ marginTop: 12 }}>
            <Sparkline
              values={
                (analysis?.timeline?.totals &&
                  analysis.timeline.totals.slice(-12)) ||
                (analysis?.issues &&
                  analysis.issues
                    .slice(0, 12)
                    .map((i) => i.impact_score || 0)) ||
                []
              }
              width={260}
              height={48}
              color="var(--accent-2)"
            />
          </div>
        </div>
        <div className="panel metric-card">
          <Badge tone="accent">Actionable</Badge>
          <h4 style={{ marginTop: "12px" }}>Clear Next Steps</h4>
          <p style={{ fontSize: "0.9rem", marginTop: "4px" }}>
            Don't just see data—see exactly what to fix and why it matters.
          </p>
          <div style={{ marginTop: 12 }}>
            <Sparkline
              values={
                (analysis?.timeline?.totals &&
                  analysis.timeline.totals.slice(-12)) ||
                (analysis?.issues &&
                  analysis.issues
                    .slice(0, 12)
                    .map((i) => i.impact_score || 0)) ||
                []
              }
              width={260}
              height={48}
              color="var(--accent)"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
