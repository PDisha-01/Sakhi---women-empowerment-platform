import { useState } from "react";
import "./QuickCompanion.css";

function QuickCompanion({ onOpenSafety, onTriggerFakeCall }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="quick-companion-wrap">
      {open && (
        <div className="quick-companion-panel" role="menu" aria-label="Quick safety actions">
          <div className="quick-companion-title">Always by your side · सखी</div>

          <a href="tel:112" className="quick-companion-action urgent">
            <span>🚨</span>
            <span>Call 112 · Emergency</span>
          </a>

          <a href="tel:181" className="quick-companion-action urgent">
            <span>🤝</span>
            <span>Call 181 · Women Helpline</span>
          </a>

          <button
            type="button"
            className="quick-companion-action sage"
            onClick={() => {
              setOpen(false);
              onTriggerFakeCall?.();
            }}
          >
            <span>📞</span>
            <span>Discreet Fake Call</span>
          </button>

          <button
            type="button"
            className="quick-companion-action"
            onClick={() => {
              setOpen(false);
              onOpenSafety?.();
            }}
          >
            <span>🛡️</span>
            <span>Open Live SOS Hub</span>
          </button>
        </div>
      )}

      <button
        type="button"
        className="quick-companion-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className="quick-companion-dot" />
        <span>{open ? "Close" : "Sakhi SOS"}</span>
      </button>
    </div>
  );
}

export default QuickCompanion;
