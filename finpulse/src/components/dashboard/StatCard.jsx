import AppIcon from "../ui/AppIcon";
import "./StatCard.css";

function StatCard({
  label,
  value,
  icon = "rupee",
  tone = "primary",
  hint = "",
  title = "",
}) {
  return (
    <article className="stat-card" data-tone={tone} title={title}>
      <div className="stat-card__icon">
        <AppIcon name={icon} size={20} />
      </div>

      <div className="stat-card__body">
        <p className="stat-card__label">{label}</p>

        <p className="stat-card__value">{value}</p>

        {hint && <p className="stat-card__hint">{hint}</p>}
      </div>
    </article>
  );
}

export default StatCard;
