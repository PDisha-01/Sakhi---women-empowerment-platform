import { useEffect, useState } from "react";
import "./FakeCallModal.css";

function formatDuration(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function FakeCallModal({ open, callerName = "Maa", onClose }) {
  const [phase, setPhase] = useState("ringing");
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);

  useEffect(() => {
    if (!open || phase !== "connected") {
      return undefined;
    }

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [open, phase]);

  // Subtle vibration pattern on supported mobile devices while ringing
  useEffect(() => {
    if (!open || phase !== "ringing" || !navigator.vibrate) {
      return undefined;
    }

    const vib = () => navigator.vibrate([500, 350, 500]);
    vib();
    const interval = setInterval(vib, 2200);
    return () => {
      clearInterval(interval);
      navigator.vibrate(0);
    };
  }, [open, phase]);

  if (!open) {
    return null;
  }

  function handleEnd() {
    setPhase("ringing");
    setSeconds(0);
    setMuted(false);
    setSpeaker(false);
    onClose?.();
  }

  return (
    <div className="fake-call-overlay" role="dialog" aria-modal="true" aria-label="Incoming call">
      <div className="fake-call-top">
        <span className="fake-call-badge">
          {phase === "ringing" ? "Incoming call" : "Mobile · Connected"}
        </span>
        <div className={`fake-call-avatar ${phase === "connected" ? "connected" : ""}`}>
          {callerName.charAt(0).toUpperCase()}
        </div>
        <h2>{callerName}</h2>
        <p>
          {phase === "ringing" ? "Mobile · +91 98•••• ••10" : formatDuration(seconds)}
        </p>
      </div>

      {phase === "connected" && (
        <div className="fake-call-controls-grid">
          <button
            type="button"
            className="fake-call-icon-btn"
            onClick={() => setMuted((m) => !m)}
          >
            <span style={muted ? { background: "#fff", color: "#140d13" } : undefined}>
              🔇
            </span>
            {muted ? "Muted" : "Mute"}
          </button>
          <button type="button" className="fake-call-icon-btn">
            <span>⌨️</span>
            Keypad
          </button>
          <button
            type="button"
            className="fake-call-icon-btn"
            onClick={() => setSpeaker((s) => !s)}
          >
            <span style={speaker ? { background: "#fff", color: "#140d13" } : undefined}>
              🔊
            </span>
            Speaker
          </button>
        </div>
      )}

      <div>
        <div className="fake-call-actions">
          <div className="fake-call-action-wrap">
            <button
              type="button"
              className="fake-call-btn decline"
              onClick={handleEnd}
              aria-label={phase === "ringing" ? "Decline call" : "End call"}
            >
              📵
            </button>
            <span>{phase === "ringing" ? "Decline" : "End"}</span>
          </div>

          {phase === "ringing" && (
            <div className="fake-call-action-wrap">
              <button
                type="button"
                className="fake-call-btn accept"
                onClick={() => setPhase("connected")}
                aria-label="Accept call"
              >
                📞
              </button>
              <span>Accept</span>
            </div>
          )}
        </div>
        <div className="fake-call-note">
          Sakhi Discreet Call · Tap Decline / End to exit
        </div>
      </div>
    </div>
  );
}

export default FakeCallModal;
