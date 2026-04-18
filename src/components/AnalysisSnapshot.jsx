import React from "react";
import Sparkline from "./Sparkline";
import { formatNumber, sentimentColor } from "../utils";

export default function AnalysisSnapshot({
  issue,
  analysisEngine,
  reviewCount,
  fallbackUsed,
  sourceIcon,
}) {
  const hasIssue = Boolean(issue);
  const impactValue = hasIssue ? formatNumber(issue.impact_score, 0) : "—";
  const headline = hasIssue
    ? issue.feature_label || issue.feature_key
    : "Awaiting analysis...";
  const summary =
    issue?.executive_summary ||
    issue?.recommendation ||
    issue?.root_cause?.summary ||
    "Upload or paste reviews to generate AI-powered product insights and roadmap recommendations.";
  const rootCause = issue?.root_cause?.summary || "N/A";
  const action = issue?.action_timeline || "N/A";
  const risk =
    issue?.business_risk?.churn_risk_pct !== undefined &&
    issue?.business_risk?.churn_risk_pct !== null
      ? `${formatNumber(issue.business_risk.churn_risk_pct, 1)}% churn risk`
      : "N/A";
  const modelName =
    analysisEngine?.provider === "openrouter"
      ? analysisEngine.model_used ||
        analysisEngine.requested_model ||
        "OpenRouter"
      : analysisEngine?.provider === "heuristic"
        ? "Local Engine"
        : "Disconnected";

  return (
    <div
      className="panel analysis-snapshot"
      style={{
        borderLeft: `4px solid ${hasIssue ? sentimentColor(issue.avg_sentiment) : "var(--border)"}`,
      }}
    >
      <div className="analysis-top">
        {sourceIcon && (
          <img
            src={sourceIcon}
            alt="Source"
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "8px",
              marginRight: "16px",
            }}
          />
        )}
        <div className="substack">
          <span className="badge accent">AI Verdict</span>
          <h2 style={{ marginTop: "8px" }}>{headline}</h2>
          <p style={{ fontSize: "1.1rem", marginTop: "4px" }}>{summary}</p>
        </div>

        <div className="analysis-score">
          <div className="priority-score">{impactValue}</div>
          <div className="mini-note">Impact Score</div>
        </div>
        <div style={{ marginLeft: 12 }}>
          <Sparkline
            values={(issue?.trend_points || issue?.trend || []).slice(-20)}
            width={140}
            height={48}
          />
        </div>
      </div>

      <div className="analysis-points">
        <div className="analysis-point">
          <strong>Next Step</strong>
          <span>{action}</span>
        </div>
        <div className="analysis-point">
          <strong>Root Cause</strong>
          <span>{rootCause}</span>
        </div>
        <div className="analysis-point">
          <strong>Risk Level</strong>
          <span>{risk}</span>
        </div>
        <div className="analysis-point">
          <strong>AI Engine</strong>
          <span>{modelName}</span>
        </div>
      </div>
    </div>
  );
}
