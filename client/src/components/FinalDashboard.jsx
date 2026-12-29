import { useEffect, useState } from "react";
import { api } from "../api/client";
import { EMPOWERING_QUOTES } from "../data/sakhiData";
import "./FinalDashboard.css";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function FinalDashboard({
  user,
  onOpenSafety,
  onOpenContacts,
  onOpenCareer,
  onOpenRights,
  onOpenEntrepreneurship,
  onTriggerFakeCall,
  onEditProfile,
}) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const quote = EMPOWERING_QUOTES[new Date().getDate() % EMPOWERING_QUOTES.length];

  useEffect(() => {
    let active = true;

    async function loadSummary() {
      try {
        setLoading(true);
        const data = await api.getDashboardSummary();
        if (active) {
          setSummary(data);
        }
      } catch {
        if (active) {
          setSummary(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadSummary();
    return () => {
      active = false;
    };
  }, [user?.name, user?.phone]);

  const userName = user?.name || "Sakhi";
  const stats = summary?.stats;
  const readiness = summary?.readiness;
  const profileProgress = readiness?.score ?? (user?.phone ? 80 : 60);
  const activities = summary?.activities || [];
  const upcomingSessions = summary?.upcomingSessions || [];

  const quickActions = [
    {
      icon: "🛡️",
      title: "Safety Hub",
      description: "Activate SOS, log safe check-ins, and share live GPS.",
      button: "Open Safety",
      className: "safety",
      action: onOpenSafety,
    },
    {
      icon: "💼",
      title: "Career",
      description: "Search jobs, freelance gigs, skills, and book mentors.",
      button: "Explore Career",
      className: "career",
      action: onOpenCareer,
    },
    {
      icon: "⚖️",
      title: "Rights & Checklists",
      description: "Know Indian women's laws, helplines & travel safety steps.",
      button: "Know Your Rights",
      className: "rural",
      action: onOpenRights || onOpenContacts,
    },
    {
      icon: "🚀",
      title: "Entrepreneurship",
      description: "Explore business ideas, funding schemes, and guides.",
      button: "Explore Business",
      className: "business",
      action: onOpenEntrepreneurship,
    },
  ];

  return (
    <div className="final-dashboard">
      {/* ACTIVE SOS WARNING */}
      {stats?.activeSosAlerts > 0 && (
        <section className="dashboard-sos-warning" role="alert">
          <div>
            <strong>🚨 You have {stats.activeSosAlerts} active SOS alert(s)</strong>
            <span>Open Safety Hub to view location details or mark yourself safe.</span>
          </div>
          <button type="button" onClick={onOpenSafety}>
            Open Safety Hub →
          </button>
        </section>
      )}

      {/* HEADER */}
      <section className="final-welcome-card">
        <div className="final-welcome-content">
          <span className="final-eyebrow">नमस्ते · YOUR SAKHI COMPANION</span>
          <h1>
            {getGreeting()}, {userName}
          </h1>
          <p>
            “{quote.text}” <strong style={{ color: "inherit", opacity: 0.9 }}>— {quote.author}</strong>
          </p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "18px" }}>
            <button type="button" className="sakhi-btn-primary" onClick={onOpenSafety}>
              🛡️ Safety &amp; SOS
            </button>
            {onTriggerFakeCall && (
              <button
                type="button"
                className="sakhi-btn-secondary"
                onClick={() => onTriggerFakeCall("Maa", 0)}
              >
                📞 Discreet Fake Call
              </button>
            )}
          </div>
        </div>

        <div className="final-profile-circle">
          {userName.charAt(0).toUpperCase()}
        </div>
      </section>

      {/* LIVE PROFILE & SAFETY READINESS */}
      <section className="final-profile-progress">
        <div className="progress-header">
          <div>
            <span className="final-eyebrow">SAFETY &amp; PROFILE READINESS</span>
            <h2>Complete your Sakhi setup</h2>
          </div>
          <strong>{profileProgress}%</strong>
        </div>

        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${profileProgress}%` }}
          />
        </div>

        {readiness?.checklist && (
          <div className="readiness-checklist">
            {readiness.checklist.map((item) => (
              <span
                key={item.key}
                className={item.completed ? "checklist-pill done" : "checklist-pill"}
              >
                {item.completed ? "✓" : "○"} {item.label}
              </span>
            ))}
          </div>
        )}

        <div className="progress-footer">
          <span>
            {profileProgress >= 100
              ? "Your Sakhi profile & safety network are all set! 🌸"
              : `${readiness?.completedCount ?? 1} of ${readiness?.totalCount ?? 5} milestones completed`}
          </span>

          <button
            type="button"
            className="complete-profile-button"
            onClick={onEditProfile}
          >
            {user?.phone ? "Edit Profile →" : "Complete Profile →"}
          </button>
        </div>
      </section>

      {/* QUICK ACCESS */}
      <section className="final-section">
        <div className="final-section-heading">
          <div>
            <span className="final-eyebrow">QUICK ACCESS</span>
            <h2>Everything you need, in one place</h2>
          </div>
          <p>Live workspace</p>
        </div>

        <div className="quick-access-grid">
          {quickActions.map((action) => (
            <div className={`quick-action-card ${action.className}`} key={action.title}>
              <div className="quick-action-icon">{action.icon}</div>
              <h3>{action.title}</h3>
              <p>{action.description}</p>
              <button
                type="button"
                className="quick-action-button"
                onClick={action.action}
              >
                {action.button}
                <span>→</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* LIVE STATS */}
      <section className="final-stats-grid">
        <div className="final-stat-card clickable-stat" onClick={onOpenContacts}>
          <div className="stat-icon">☎️</div>
          <div>
            <span>Contacts</span>
            <strong>{loading ? "—" : (stats?.emergencyContacts ?? 0)}</strong>
            <small>Trusted network</small>
          </div>
        </div>

        <div className="final-stat-card clickable-stat" onClick={onOpenCareer}>
          <div className="stat-icon">💼</div>
          <div>
            <span>Opportunities</span>
            <strong>{loading ? "—" : (stats?.totalOpportunities ?? 0)}</strong>
            <small>
              {stats ? `${stats.jobsCount} jobs · ${stats.freelanceCount} gigs` : "Jobs & freelance"}
            </small>
          </div>
        </div>

        <div className="final-stat-card clickable-stat" onClick={onOpenCareer}>
          <div className="stat-icon">🤝</div>
          <div>
            <span>Mentors</span>
            <strong>{loading ? "—" : (stats?.mentorsCount ?? 0)}</strong>
            <small>{stats?.mentorshipRequestsCount ?? 0} request(s) sent</small>
          </div>
        </div>

        <div className="final-stat-card clickable-stat" onClick={onOpenSafety}>
          <div className="stat-icon">🛡️</div>
          <div>
            <span>Safety Status</span>
            <strong>{stats?.activeSosAlerts > 0 ? "Alert" : "Ready"}</strong>
            <small>
              {stats?.activeSosAlerts > 0
                ? `${stats.activeSosAlerts} active SOS`
                : "No active alerts"}
            </small>
          </div>
        </div>
      </section>

      {/* LOWER DASHBOARD */}
      <section className="final-lower-grid">
        {/* REAL ACTIVITY FEED */}
        <div className="final-panel">
          <div className="panel-header">
            <div>
              <span className="final-eyebrow">LIVE ACTIVITY</span>
              <h2>Recent Activity</h2>
            </div>
          </div>

          <div className="activity-list">
            {loading ? (
              <p className="dashboard-muted">Loading your activity...</p>
            ) : activities.length === 0 ? (
              <p className="dashboard-muted">
                Your actions will appear here automatically.
              </p>
            ) : (
              activities.map((activity) => (
                <div className="activity-item" key={activity.id}>
                  <div className="activity-icon">{activity.icon}</div>
                  <div className="activity-content">
                    <h3>{activity.title}</h3>
                    <p>{activity.description}</p>
                  </div>
                  <span className="activity-time">{activity.time}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* UPCOMING SESSIONS / GOAL */}
        <div className="final-panel goal-panel">
          <div className="panel-header">
            <div>
              <span className="final-eyebrow">MENTORSHIP</span>
              <h2>Upcoming Sessions</h2>
            </div>
            <span className="goal-badge">{upcomingSessions.length} scheduled</span>
          </div>

          {upcomingSessions.length > 0 ? (
            <div className="upcoming-sessions-list">
              {upcomingSessions.map((session) => (
                <div className="upcoming-session-item" key={session.id}>
                  <div>
                    <strong>{session.mentorshipRequest?.mentor?.name}</strong>
                    <small>
                      {new Date(session.scheduledAt).toLocaleString("en-IN", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      · {session.duration} min
                    </small>
                  </div>
                  {session.meetingUrl && (
                    <a
                      href={session.meetingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="session-join-link"
                    >
                      Join →
                    </a>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="goal-content">
              <div className="goal-circle">
                <div>
                  <strong>{profileProgress}%</strong>
                  <span>Ready</span>
                </div>
              </div>

              <div className="goal-details">
                <h3>Keep moving forward 🌸</h3>
                <p>
                  Connect with a mentor in Career Hub to schedule your first
                  1-on-1 guidance session.
                </p>
                <button
                  type="button"
                  className="goal-button"
                  onClick={onOpenCareer}
                >
                  Find a Mentor →
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* EMPOWERMENT BANNER */}
      <section className="empowerment-banner">
        <div className="empowerment-icon">🌸</div>
        <div>
          <span className="final-eyebrow">SAKHI REMINDER</span>
          <h2>Your journey. Your choices. Your future.</h2>
          <p>Every small step you take today builds a stronger tomorrow.</p>
        </div>
        <button
          type="button"
          className="empowerment-button"
          onClick={onOpenEntrepreneurship}
        >
          Keep Growing →
        </button>
      </section>
    </div>
  );
}

export default FinalDashboard;
