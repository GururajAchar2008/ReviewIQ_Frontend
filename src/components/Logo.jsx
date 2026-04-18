import React from "react";

export default function Logo({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}
    >
      <rect width="32" height="32" rx="8" fill="var(--accent)" />
      <path
        d="M10 10H22M10 16H18M10 22H22"
        stroke="var(--bg)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle
        cx="24"
        cy="24"
        r="4"
        fill="var(--accent-2)"
        stroke="var(--bg)"
        strokeWidth="2"
      />
    </svg>
  );
}
