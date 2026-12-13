import "./ProgressBar.css";

function ProgressBar({ value, label = "Progress", tone = "default" }) {
  const clamped = Math.min(100, Math.max(0, Number(value) || 0));

  return (
    <div
      className={`progress ${tone !== "default" ? `progress--${tone}` : ""}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
    >
      <div className="progress__bar" style={{ width: `${clamped}%` }} />
    </div>
  );
}

export default ProgressBar;
