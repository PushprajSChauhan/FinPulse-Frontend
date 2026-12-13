import AppIcon from "../ui/AppIcon";
import "./InsightList.css";

const TONE_CONFIG = {
  positive: {
    icon: "check-circle",
    label: "Positive",
  },
  neutral: {
    icon: "info",
    label: "Information",
  },
  warning: {
    icon: "alert",
    label: "Warning",
  },
};

export default function InsightList({ insights = [] }) {
  if (!Array.isArray(insights) || insights.length === 0) {
    return (
      <p className="insight-list__empty">
        No financial insights available yet.
      </p>
    );
  }

  return (
    <div className="insight-list">
      {insights.map((insight, index) => {
        const tone = TONE_CONFIG[insight.tone] ? insight.tone : "neutral";

        const config = TONE_CONFIG[tone];

        return (
          <article
            className="insight-list__item"
            data-tone={tone}
            key={`${insight.title}-${index}`}
          >
            <div className="insight-list__icon">
              <AppIcon name={config.icon} size={19} />
            </div>

            <div className="insight-list__content">
              <h4 className="insight-list__title">{insight.title}</h4>

              <p className="insight-list__message">{insight.message}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
