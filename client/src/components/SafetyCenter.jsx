import { useCallback, useEffect, useState } from "react";
import { api } from "../api/client";
import { INDIAN_HELPLINES } from "../data/sakhiData";
import ConfirmModal from "./ConfirmModal";
import "./SafetyCenter.css";

function getCurrentCoords() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 7000, maximumAge: 15000 }
    );
  });
}

function formatDateTime(value) {
  return new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function SafetyCenter({ onOpenContacts, onOpenRights, onTriggerFakeCall, notify }) {
  const [locationMessage, setLocationMessage] = useState("");
  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [sosLoading, setSosLoading] = useState(false);
  const [checkInLoading, setCheckInLoading] = useState(false);
  const [resolvingId, setResolvingId] = useState(null);
  const [confirmSosOpen, setConfirmSosOpen] = useState(false);
  const [lastAlert, setLastAlert] = useState(null);
  const [fakeCaller, setFakeCaller] = useState("Maa");

  const loadEvents = useCallback(async () => {
    try {
      setEventsLoading(true);
      const data = await api.getSafetyEvents(15);
      setEvents(data.events || []);
    } catch (error) {
      notify?.(error.message || "Unable to load safety history", "error");
    } finally {
      setEventsLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const data = await api.getSafetyEvents(15);
        if (active) setEvents(data.events || []);
      } catch (error) {
        if (active) {
          notify?.(error.message || "Unable to load safety history", "error");
        }
      } finally {
        if (active) setEventsLoading(false);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, [notify]);

  const activeSosEvent = events.find(
    (event) => event.type === "SOS" && event.status === "ACTIVE"
  );

  async function triggerEvent(type) {
    const isCheckIn = type === "CHECK_IN";
    if (isCheckIn) {
      setCheckInLoading(true);
    } else {
      setSosLoading(true);
    }

    try {
      const coords = await getCurrentCoords();
      const payload = {
        type,
        ...(coords ? { latitude: coords.latitude, longitude: coords.longitude } : {}),
      };

      const data = await api.triggerSafetyEvent(payload);
      setLastAlert(data);
      setConfirmSosOpen(false);

      notify?.(
        isCheckIn
          ? "Safe check-in logged with your safety timeline."
          : "Emergency SOS activated! Share the alert links with your contacts immediately.",
        isCheckIn ? "success" : "error"
      );

      await loadEvents();
    } catch (error) {
      notify?.(error.message || "Unable to trigger safety alert", "error");
    } finally {
      setSosLoading(false);
      setCheckInLoading(false);
    }
  }

  async function handleUpdateEventStatus(eventId, status) {
    try {
      setResolvingId(eventId);
      await api.updateSafetyEventStatus(eventId, status);
      notify?.(`Alert marked as ${status.toLowerCase()}.`, "success");
      if (lastAlert?.emergencyEvent?.id === eventId) {
        setLastAlert(null);
      }
      await loadEvents();
    } catch (error) {
      notify?.(error.message || "Unable to update alert status", "error");
    } finally {
      setResolvingId(null);
    }
  }

  function shareLocation() {
    setLocationMessage("Getting your location...");

    if (!navigator.geolocation) {
      setLocationMessage("Location is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const locationUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;

        try {
          if (navigator.share) {
            await navigator.share({
              title: "My Current Location",
              text: "This is my current location. Please check on me.",
              url: locationUrl,
            });
            setLocationMessage("Location shared successfully.");
          } else {
            await navigator.clipboard.writeText(locationUrl);
            setLocationMessage(
              "Location link copied. You can send it to a trusted person."
            );
          }
          notify?.("Location link ready to share.", "success");
        } catch {
          try {
            await navigator.clipboard.writeText(locationUrl);
            setLocationMessage("Location link copied to clipboard.");
          } catch {
            setLocationMessage(`Location found: ${locationUrl}`);
          }
        }
      },
      (error) => {
        if (error.code === 1) {
          setLocationMessage(
            "Location permission was denied. Please allow location access."
          );
        } else if (error.code === 2) {
          setLocationMessage("Unable to determine your location.");
        } else {
          setLocationMessage("Unable to get your location. Please try again.");
        }
      }
    );
  }

  function scrollToResources() {
    const resources = document.getElementById("safety-resources");
    if (resources) {
      resources.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="safety-center">
      {/* PAGE HEADER */}
      <section className="safety-header">
        <div>
          <span className="safety-eyebrow">SAFETY CENTER</span>
          <h2>Your safety comes first.</h2>
          <p>
            One-tap emergency SOS, safe check-ins, live GPS sharing, and
            emergency alert logs backed by your Sakhi account.
          </p>
        </div>
        <div className="safety-header-icon">🛡️</div>
      </section>

      {/* ACTIVE SOS BANNER */}
      {activeSosEvent && (
        <section className="active-sos-banner" role="alert">
          <div>
            <strong>🚨 Active Emergency SOS Alert</strong>
            <p>
              Triggered on {formatDateTime(activeSosEvent.createdAt)}.
              {activeSosEvent.latitude !== null && activeSosEvent.longitude !== null && (
                <>
                  {" "}
                  <a
                    href={`https://www.google.com/maps?q=${activeSosEvent.latitude},${activeSosEvent.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open captured location →
                  </a>
                </>
              )}
            </p>
          </div>
          <div className="active-sos-actions">
            <button
              type="button"
              className="resolve-sos-button"
              disabled={resolvingId === activeSosEvent.id}
              onClick={() => handleUpdateEventStatus(activeSosEvent.id, "RESOLVED")}
            >
              {resolvingId === activeSosEvent.id ? "Updating..." : "✓ I'm Safe (Resolve)"}
            </button>
            <button
              type="button"
              className="cancel-sos-button"
              disabled={resolvingId === activeSosEvent.id}
              onClick={() => handleUpdateEventStatus(activeSosEvent.id, "CANCELLED")}
            >
              Cancel Alert
            </button>
          </div>
        </section>
      )}

      {/* EMERGENCY SOS CARD */}
      <section className="sos-card">
        <div className="sos-content">
          <span className="sos-eyebrow">EMERGENCY</span>
          <h3>Need immediate help?</h3>
          <p>
            Triggering SOS records your live coordinates (when permitted) and
            generates instant SMS &amp; WhatsApp alert links for your trusted contacts.
          </p>
        </div>

        <div className="sos-card-buttons">
          <button
            type="button"
            className="sos-button"
            disabled={sosLoading}
            onClick={() => setConfirmSosOpen(true)}
          >
            {sosLoading ? "Activating..." : "🚨  EMERGENCY SOS"}
          </button>

          <button
            type="button"
            className="checkin-button"
            disabled={checkInLoading}
            onClick={() => triggerEvent("CHECK_IN")}
          >
            {checkInLoading ? "Logging..." : "✅ Safe Check-in"}
          </button>
        </div>
      </section>

      {/* GENERATED ALERT DISPATCH PANEL */}
      {lastAlert?.notifiedContacts && lastAlert.emergencyEvent?.type === "SOS" && (
        <section className="alert-dispatch-card">
          <div className="alert-dispatch-header">
            <h3>Quick-Notify Your Emergency Contacts</h3>
            {lastAlert.mapsUrl && (
              <a
                href={lastAlert.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="maps-chip"
              >
                📍 View Location Link
              </a>
            )}
          </div>

          {lastAlert.notifiedContacts.length === 0 ? (
            <p className="alert-empty-note">
              You have no emergency contacts saved yet.{" "}
              <button type="button" className="inline-link-btn" onClick={onOpenContacts}>
                Add trusted contacts →
              </button>
            </p>
          ) : (
            <div className="dispatch-grid">
              {lastAlert.notifiedContacts.map((contact) => (
                <div className="dispatch-contact" key={contact.id}>
                  <div>
                    <strong>
                      {contact.name} {contact.isPrimary ? "★" : ""}
                    </strong>
                    <span>{contact.phone}</span>
                  </div>
                  <div className="dispatch-links">
                    <a href={`tel:${contact.phone}`} className="dispatch-btn call">
                      Call
                    </a>
                    <a href={contact.smsLink} className="dispatch-btn sms">
                      SMS
                    </a>
                    <a
                      href={contact.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dispatch-btn wa"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* DISCREET FAKE CALL TOOL */}
      <section className="alert-dispatch-card" style={{ borderColor: "#d9bfa8", background: "linear-gradient(135deg, #fffdf9, #f7efe5)" }}>
        <div className="alert-dispatch-header">
          <div>
            <span className="safety-eyebrow">DISCREET EXIT TOOL</span>
            <h3>Need a polite reason to leave?</h3>
          </div>
          <span className="maps-chip" style={{ background: "#e6f4f0", color: "#1b6b5a", borderColor: "#9dd1c4" }}>
            Private &amp; Instant
          </span>
        </div>
        <p style={{ margin: "0 0 14px", color: "#6c525f", fontSize: "14px", lineHeight: 1.55 }}>
          Trigger a realistic incoming call screen when you feel uncomfortable in a
          cab, street, or gathering. Works offline — zero alerts sent.
        </p>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
          <select
            aria-label="Choose fake caller"
            value={fakeCaller}
            onChange={(e) => setFakeCaller(e.target.value)}
            style={{
              padding: "10px 14px",
              borderRadius: "11px",
              border: "1px solid #d9bfa8",
              background: "#fffdf9",
              color: "#3d1029",
              fontWeight: 600,
              fontSize: "14px",
            }}
          >
            <option value="Maa">Caller: Maa</option>
            <option value="Didi">Caller: Didi</option>
            <option value="Papa">Caller: Papa</option>
            <option value="Office Manager">Caller: Office Manager</option>
          </select>

          <button
            type="button"
            className="sakhi-btn-primary"
            onClick={() => onTriggerFakeCall?.(fakeCaller, 0)}
          >
            📞 Ring Now
          </button>
          <button
            type="button"
            className="sakhi-btn-secondary"
            onClick={() => {
              notify?.(`Fake call from ${fakeCaller} scheduled in 5 seconds.`, "info");
              onTriggerFakeCall?.(fakeCaller, 5000);
            }}
          >
            ⏱ Ring in 5s
          </button>
        </div>
      </section>

      {/* QUICK HELP */}
      <section className="quick-help">
        <span className="safety-eyebrow">VERIFIED 24×7 HELPLINES</span>
        <h2>Emergency &amp; Support Numbers</h2>

        <div className="emergency-services" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))" }}>
          {INDIAN_HELPLINES.map((line) => (
            <a
              key={line.number}
              href={`tel:${line.number}`}
              className="service-card"
            >
              <div className="service-icon">{line.icon}</div>
              <div>
                <strong>{line.label}</strong>
                <span>{line.number}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* THREE SAFETY FEATURES */}
      <section className="safety-feature-grid">
        <div className="feature-card">
          <div className="feature-icon">👥</div>
          <h3>Trusted Contacts</h3>
          <p>
            Add people you trust so they can be reached instantly during an
            emergency.
          </p>
          <button type="button" className="feature-button" onClick={onOpenContacts}>
            Manage Contacts
          </button>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📍</div>
          <h3>Share Location</h3>
          <p>
            Quickly share your current live Google Maps location with a trusted
            person.
          </p>
          <button type="button" className="feature-button" onClick={shareLocation}>
            Share Location
          </button>
          {locationMessage && (
            <div className="location-message">{locationMessage}</div>
          )}
        </div>

        <div className="feature-card">
          <div className="feature-icon">⚖️</div>
          <h3>Know Your Rights</h3>
          <p>
            Zero FIR, POSH Act, night-arrest protection, cyber reporting, and
            interactive safety checklists.
          </p>
          <button
            type="button"
            className="feature-button"
            onClick={onOpenRights || scrollToResources}
          >
            Open Rights Hub
          </button>
        </div>
      </section>

      {/* SAFETY HISTORY TIMELINE */}
      <section className="safety-history-section">
        <div className="resources-header">
          <span className="safety-eyebrow">ACTIVITY LOG</span>
          <h2>Your Safety History</h2>
          <p>Recent SOS alerts and safe check-ins recorded on your account.</p>
        </div>

        {eventsLoading ? (
          <p className="history-muted">Loading safety history...</p>
        ) : events.length === 0 ? (
          <div className="history-empty">
            No alerts or check-ins yet. Try logging a Safe Check-in to test your
            safety timeline.
          </div>
        ) : (
          <div className="history-list">
            {events.map((event) => (
              <div className="history-item" key={event.id}>
                <div className="history-icon">
                  {event.type === "CHECK_IN" ? "✅" : "🚨"}
                </div>
                <div className="history-details">
                  <div className="history-top">
                    <strong>
                      {event.type === "CHECK_IN" ? "Safe Check-in" : "Emergency SOS"}
                    </strong>
                    <span className={`event-status-badge ${event.status.toLowerCase()}`}>
                      {event.status}
                    </span>
                  </div>
                  <p>{formatDateTime(event.createdAt)}</p>
                </div>
                <div className="history-actions">
                  {event.latitude !== null && event.longitude !== null && (
                    <a
                      href={`https://www.google.com/maps?q=${event.latitude},${event.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="maps-chip small"
                    >
                      Map →
                    </a>
                  )}
                  {event.type === "SOS" && event.status === "ACTIVE" && (
                    <button
                      type="button"
                      className="resolve-mini-btn"
                      disabled={resolvingId === event.id}
                      onClick={() => handleUpdateEventStatus(event.id, "RESOLVED")}
                    >
                      Resolve
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SAFETY RESOURCES */}
      <section id="safety-resources" className="resources-section">
        <div className="resources-header">
          <span className="safety-eyebrow">SAFETY GUIDE</span>
          <h2>Safety Resources</h2>
          <p>
            Helpful information to keep you prepared in different situations.
          </p>
        </div>

        <div className="resources-grid">
          <article className="resource-card">
            <div className="resource-icon">🏠</div>
            <div>
              <h3>Personal Safety</h3>
              <p>
                Stay aware of your surroundings, keep your phone accessible and
                inform someone you trust about your whereabouts.
              </p>
            </div>
          </article>

          <article className="resource-card">
            <div className="resource-icon">🚶‍♀️</div>
            <div>
              <h3>While Travelling</h3>
              <p>
                Prefer well-lit routes, keep emergency contacts available and
                share your journey with someone you trust.
              </p>
            </div>
          </article>

          <article className="resource-card">
            <div className="resource-icon">📱</div>
            <div>
              <h3>Emergency Preparedness</h3>
              <p>
                Keep important numbers saved and make sure your emergency
                contacts are always up to date.
              </p>
            </div>
          </article>

          <article className="resource-card">
            <div className="resource-icon">🆘</div>
            <div>
              <h3>During an Emergency</h3>
              <p>
                Move toward a safe location, contact emergency services and
                alert someone you trust as soon as possible.
              </p>
            </div>
          </article>
        </div>
      </section>

      <ConfirmModal
        open={confirmSosOpen}
        title="Activate Emergency SOS?"
        message="Sakhi will record an active SOS alert with your current location (if permitted) and prepare instant Call, SMS, and WhatsApp links for your emergency contacts."
        confirmLabel="Activate SOS Now"
        cancelLabel="Cancel"
        danger
        loading={sosLoading}
        onConfirm={() => triggerEvent("SOS")}
        onCancel={() => setConfirmSosOpen(false)}
      />
    </div>
  );
}

export default SafetyCenter;
