import { useState } from "react";
import {
  INDIAN_HELPLINES,
  SAFETY_CHECKLISTS,
  WOMENS_RIGHTS,
} from "../data/sakhiData";
import "./RightsHub.css";

const CHECKLIST_STORAGE_KEY = "sakhi_safety_checklist_done";

function loadChecked() {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function RightsHub({ onOpenSafety, onTriggerFakeCall }) {
  const [activeChecklist, setActiveChecklist] = useState(SAFETY_CHECKLISTS[0].id);
  const [checkedKeys, setCheckedKeys] = useState(loadChecked);

  const currentList =
    SAFETY_CHECKLISTS.find((list) => list.id === activeChecklist) ||
    SAFETY_CHECKLISTS[0];

  function toggleItem(key) {
    setCheckedKeys((prev) => {
      const next = prev.includes(key)
        ? prev.filter((item) => item !== key)
        : [...prev, key];
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  const completedInCurrent = currentList.items.filter((_, idx) =>
    checkedKeys.includes(`${currentList.id}-${idx}`)
  ).length;

  return (
    <div className="rights-hub">
      <section className="rights-hero">
        <div>
          <span className="rights-eyebrow">KNOW YOUR RIGHTS · अधिकार और सुरक्षा</span>
          <h1>Strength begins with knowing your rights.</h1>
          <p>
            Plain-language legal protections for women in India, interactive
            safety checklists for everyday travel, and verified 24×7 helplines —
            always one tap away.
          </p>
        </div>

        <a href="tel:181" className="rights-hero-pill">
          <strong>181</strong>
          <span>24×7 Women Helpline</span>
        </a>
      </section>

      {/* LEGAL RIGHTS */}
      <section className="rights-section">
        <div className="rights-section-head">
          <span className="rights-eyebrow dark">INDIAN LEGAL PROTECTIONS</span>
          <h2>Your Rights, Simplified</h2>
          <p>Practical knowledge every woman deserves to carry with confidence.</p>
        </div>

        <div className="rights-grid">
          {WOMENS_RIGHTS.map((item) => (
            <article className="right-card" key={item.id}>
              <div className="right-card-top">
                <div className="right-icon">{item.icon}</div>
                <span className="right-cat">{item.category}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <div className="right-tip">💡 {item.tip}</div>
            </article>
          ))}
        </div>
      </section>

      {/* INTERACTIVE SAFETY CHECKLISTS */}
      <section className="rights-section">
        <div className="rights-section-head">
          <span className="rights-eyebrow dark">STAY PREPARED</span>
          <h2>Interactive Safety Checklists</h2>
          <p>
            Tick items off as you go — your progress saves automatically on this
            device.
          </p>
        </div>

        <div className="checklist-tabs">
          {SAFETY_CHECKLISTS.map((list) => (
            <button
              key={list.id}
              type="button"
              className={`checklist-tab ${activeChecklist === list.id ? "active" : ""}`}
              onClick={() => setActiveChecklist(list.id)}
            >
              {list.icon} {list.title}
            </button>
          ))}
        </div>

        <div className="checklist-card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <h3 style={{ margin: 0, color: "var(--sakhi-plum)" }}>
              {currentList.icon} {currentList.title}
            </h3>
            <span
              style={{
                fontSize: "12.5px",
                fontWeight: 700,
                color: "var(--sakhi-sage)",
                background: "var(--sakhi-sage-soft)",
                padding: "5px 12px",
                borderRadius: "999px",
              }}
            >
              {completedInCurrent} / {currentList.items.length} checked
            </span>
          </div>

          <div className="checklist-items">
            {currentList.items.map((text, idx) => {
              const key = `${currentList.id}-${idx}`;
              const isDone = checkedKeys.includes(key);
              return (
                <label
                  key={key}
                  className={`checklist-row ${isDone ? "checked" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => toggleItem(key)}
                  />
                  <span>{text}</span>
                </label>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "18px",
            }}
          >
            {onTriggerFakeCall && (
              <button
                type="button"
                className="sakhi-btn-secondary"
                onClick={onTriggerFakeCall}
              >
                📞 Try Discreet Fake Call
              </button>
            )}
            {onOpenSafety && (
              <button
                type="button"
                className="sakhi-btn-primary"
                onClick={onOpenSafety}
              >
                Open Live SOS Center →
              </button>
            )}
          </div>
        </div>
      </section>

      {/* FULL HELPLINE DIRECTORY */}
      <section className="rights-section">
        <div className="rights-section-head">
          <span className="rights-eyebrow dark">VERIFIED 24×7 SUPPORT</span>
          <h2>India Women&apos;s Helpline Directory</h2>
          <p>Tap any card on mobile to dial directly.</p>
        </div>

        <div className="helpline-grid">
          {INDIAN_HELPLINES.map((line) => (
            <a
              key={line.number}
              href={`tel:${line.number}`}
              className={`helpline-card ${line.tone}`}
            >
              <div className="helpline-icon">{line.icon}</div>
              <div>
                <strong>{line.label}</strong>
                <span className="helpline-number">{line.number}</span>
                <span className="helpline-sub">{line.sub}</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

export default RightsHub;
