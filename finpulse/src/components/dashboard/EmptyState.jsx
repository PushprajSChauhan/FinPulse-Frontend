import AppIcon from "../ui/AppIcon";
import "./EmptyState.css";

export default function EmptyState({
  title,
  message = "",
  icon = "inbox",
  children,
}) {
  return (
    <section className="empty-state" role="status">
      <div className="empty-state__icon">
        <AppIcon name={icon} size={28} />
      </div>

      <h3 className="empty-state__title">{title}</h3>

      {message && <p className="empty-state__message">{message}</p>}

      {children && <div className="empty-state__actions">{children}</div>}
    </section>
  );
}
