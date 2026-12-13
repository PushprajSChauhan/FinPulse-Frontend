import "./StatusBadge.css";

const TONES = {
  ACTIVE: "success",
  PUBLISHED: "success",
  ACHIEVED: "success",
  RESOLVED: "success",
  PAID_OFF: "success",
  INCOME: "success",

  LOW: "info",
  NEW: "info",

  MEDIUM: "warning",
  DRAFT: "warning",
  REVIEWED: "warning",
  ACKNOWLEDGED: "warning",
  ON_HOLD: "warning",
  PENDING_VERIFICATION: "warning",

  HIGH: "error",
  OVERDUE: "error",
  DEACTIVATED: "error",
  OPEN: "error",
  EXPENSE: "error",

  CRITICAL: "critical",
  IN_PROGRESS: "primary",

  ARCHIVED: "neutral",
  CANCELLED: "neutral",
};

function humanize(value) {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function StatusBadge({ value, label = "" }) {
  const tone = TONES[value] || "neutral";
  const text = label || humanize(value || "");

  return (
    <span className={`status-badge status-badge--${tone}`}>
      <span className="status-badge__dot" aria-hidden="true" />
      {text}
    </span>
  );
}

export default StatusBadge;
