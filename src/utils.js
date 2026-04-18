export const STORAGE_KEY = "reviewiq:workspace:v1";
export const API_BASE = import.meta.env.VITE_API_BASE || "/api";
export const MIN_PROCESSING_MS = 2200;

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function formatNumber(value, digits = 0) {
  if (value === null || value === undefined || Number.isNaN(Number(value)))
    return "—";
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(Number(value));
}

export function formatSignedPercent(value, digits = 0) {
  if (value === null || value === undefined || Number.isNaN(Number(value)))
    return "—";
  const rounded = Number(value);
  const sign = rounded > 0 ? "+" : rounded < 0 ? "−" : "";
  return `${sign}${formatNumber(Math.abs(rounded), digits)}%`;
}

export function formatDate(value) {
  if (!value) return "Unknown date";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatShortDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(date);
}

export function capitalize(value) {
  if (!value) return "";
  return `${value}`.charAt(0).toUpperCase() + `${value}`.slice(1);
}

export function sentimentColor(score) {
  if (score === null || score === undefined || Number.isNaN(Number(score)))
    return "#8ca0be";
  const s = Number(score);
  if (s >= 0.6) return "#33d17a";
  if (s >= 0.25) return "#55d6be";
  if (s > -0.25) return "#8ca0be";
  if (s > -0.6) return "#ffb020";
  return "#ff6b5e";
}

export function softenColor(color, alpha = 0.16) {
  if (!color) return `rgba(85, 214, 190, ${alpha})`;
  if (color.startsWith("#")) {
    const hex = color.slice(1);
    const expanded =
      hex.length === 3
        ? hex
            .split("")
            .map((c) => `${c}${c}`)
            .join("")
        : hex;
    const num = parseInt(expanded, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return color;
}

export function shorten(text, max = 96) {
  if (!text) return "";
  const value = String(text).trim();
  return value.length <= max ? value : `${value.slice(0, max - 1)}…`;
}

export function approximateRows(text) {
  if (!text) return 0;
  const lines = text.split(/\r?\n/).filter(Boolean);
  return Math.max(lines.length - 1, lines.length);
}

export function csvPreview(text, lines = 8) {
  if (!text) return "";
  return text.split(/\r?\n/).slice(0, lines).join("\n");
}

export function downloadJson(filename, payload) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function buildPoints(values, width, height, padding, maxValue) {
  const usableWidth = width - padding * 2;
  const usableHeight = height - padding * 2;
  const normalizedMax = Math.max(maxValue, 1);
  return values
    .map((value, index) => {
      const x =
        padding +
        (values.length <= 1
          ? usableWidth / 2
          : (index * usableWidth) / (values.length - 1));
      const y = height - padding - (value / normalizedMax) * usableHeight;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
}

export function normalizeView(value) {
  const candidate = String(value || "")
    .trim()
    .toLowerCase();
  // NAV_ITEMS lives in App.jsx; components should pass normalized views.
  return candidate;
}

export function getViewFromHash() {
  if (typeof window === "undefined") return "home";
  const raw = window.location.hash.replace(/^#/, "");
  return normalizeView(raw) || "home";
}

export function setHashView(view) {
  if (typeof window === "undefined") return;
  const hash = `#${normalizeView(view)}`;
  if (window.location.hash !== hash) {
    window.location.hash = hash;
  }
}
