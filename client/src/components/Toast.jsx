import "./Toast.css";

const ICONS = {
  success: "✅",
  error: "⚠️",
  info: "🌸",
};

function Toast({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) {
    return null;
  }

  return (
    <div className="sakhi-toast-container" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div className={`sakhi-toast ${toast.type || "info"}`} key={toast.id}>
          <span className="sakhi-toast-icon">{ICONS[toast.type] || "🌸"}</span>
          <span className="sakhi-toast-text">{toast.message}</span>
          <button
            type="button"
            className="sakhi-toast-close"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

export default Toast;
