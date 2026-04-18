import React from "react";
import { buildPoints } from "../utils";

export default function Sparkline({
  values = [],
  width = 120,
  height = 36,
  color = "var(--accent)",
}) {
  if (!values || !values.length) return <svg width={width} height={height} />;
  const max = Math.max(...values.map((v) => Number(v) || 0), 1);
  const padding = 4;
  const points = buildPoints(values, width, height, padding, max);
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      <polyline
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}
