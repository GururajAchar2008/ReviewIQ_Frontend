import React from "react";

export default function StepCard({ index, title, text }) {
  return (
    <article className="step-card">
      <div className="step-index">{index}</div>
      <div className="step-copy">
        <div className="step-title">{title}</div>
        <div className="step-text">{text}</div>
      </div>
    </article>
  );
}
