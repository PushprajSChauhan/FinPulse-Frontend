import "./LoadingState.css";

export default function LoadingState({ message = "Loading...", rows = 0 }) {
  const rowCount = Math.max(0, Math.floor(Number(rows) || 0));

  return (
    <div className="loading-state" role="status" aria-live="polite">
      {rowCount > 0 ? (
        <div className="loading-state__skeleton-list" aria-hidden="true">
          {Array.from({ length: rowCount }, (_, index) => (
            <div className="loading-state__skeleton-row" key={index}>
              <span className="loading-state__skeleton-line loading-state__skeleton-line--short" />
              <span className="loading-state__skeleton-line" />
            </div>
          ))}
        </div>
      ) : (
        <span className="loading-state__spinner" aria-hidden="true" />
      )}

      <p className="loading-state__message">{message}</p>
    </div>
  );
}
