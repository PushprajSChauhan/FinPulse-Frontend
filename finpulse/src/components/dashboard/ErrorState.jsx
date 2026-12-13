import "./ErrorState.css";

export default function ErrorState({
  message = "Something went wrong. Please try again.",
  onRetry,
}) {
  return (
    <section className="error-state" role="alert">
      <div className="error-state__icon" aria-hidden="true">
        !
      </div>

      <h3 className="error-state__title">Unable to load data</h3>

      <p className="error-state__message">{message}</p>

      {typeof onRetry === "function" && (
        <button type="button" className="error-state__retry" onClick={onRetry}>
          Retry
        </button>
      )}
    </section>
  );
}
