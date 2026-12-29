import "./Toast.css";

function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="sakhi-modal-overlay" role="dialog" aria-modal="true" aria-label={title}>
      <div className="sakhi-modal-card">
        <div className="sakhi-modal-header">
          <h3>{title}</h3>
          <button
            type="button"
            className="sakhi-modal-close"
            onClick={onCancel}
            aria-label="Close dialog"
          >
            ×
          </button>
        </div>

        <div className="sakhi-modal-body">{message}</div>

        <div className="sakhi-modal-actions">
          <button
            type="button"
            className="sakhi-btn-secondary"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className={danger ? "sakhi-btn-danger" : "sakhi-btn-primary"}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Processing..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
