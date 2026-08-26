import React from "react";
import "./FinalDashboard.css";

function FinalDashboard({
  user,
  onOpenSafety,
  onOpenContacts,
  onOpenCareer,
  onOpenEntrepreneurship,
  onEditProfile,
}) {
  const userName = user?.name || "Sakhi";

  const profileProgress =
    user?.phone ? 100 : 85;

  const quickActions = [
    {
      icon: "🛡️",
      title: "Safety Hub",
      description:
        "Stay protected and access emergency support.",
      button: "Open Safety",
      className: "safety",
      action: onOpenSafety,
    },
    {
      icon: "💼",
      title: "Career",
      description:
        "Explore jobs, skills, learning and mentorship.",
      button: "Explore Career",
      className: "career",
      action: onOpenCareer,
    },
    {
      icon: "🚀",
      title: "Entrepreneurship",
      description:
        "Build your business ideas and grow your venture.",
      button: "Explore Business",
      className: "business",
      action: onOpenEntrepreneurship,
    },
    {
      icon: "☎️",
      title: "Emergency Contacts",
      description:
        "Manage the people you can contact during an emergency.",
      button: "Manage Contacts",
      className: "rural",
      action: onOpenContacts,
    },
  ];

  const activities = [
    {
      icon: "🎓",
      title: "Learning journey started",
      description:
        "You explored Business Learning.",
      time: "Recently",
    },
    {
      icon: "💼",
      title: "Career section explored",
      description:
        "You viewed career opportunities.",
      time: "Today",
    },
    {
      icon: "🛡️",
      title: "Safety Centre visited",
      description:
        "Your safety resources are available anytime.",
      time: "Today",
    },
  ];

  return (
    <div className="final-dashboard">

      {/* =====================================
          HEADER
      ===================================== */}

      <section className="final-welcome-card">

        <div className="final-welcome-content">

          <span className="final-eyebrow">
            YOUR SAKHI JOURNEY
          </span>

          <h1>
            Good afternoon, {userName} 👋
          </h1>

          <p>
            Welcome back to your personal Sakhi space.
            Continue building your skills, career,
            confidence and independence.
          </p>

        </div>

        <div className="final-profile-circle">
          {userName.charAt(0).toUpperCase()}
        </div>

      </section>


      {/* =====================================
          PROFILE PROGRESS
      ===================================== */}

      <section className="final-profile-progress">

        <div className="progress-header">

          <div>

            <span className="final-eyebrow">
              YOUR PROFILE
            </span>

            <h2>
              Complete your Sakhi profile
            </h2>

          </div>

          <strong>
            {profileProgress}%
          </strong>

        </div>

        <div className="progress-bar-container">

          <div
            className="progress-bar-fill"
            style={{
              width: `${profileProgress}%`,
            }}
          />

        </div>

        <div className="progress-footer">

          <span>
            {profileProgress >= 100
              ? "Your profile is complete! 🌸"
              : "You're almost there!"}
          </span>

          <button
            type="button"
            className="complete-profile-button"
            onClick={onEditProfile}
          >
            {profileProgress >= 100
              ? "Edit Profile →"
              : "Complete Profile →"}
          </button>

        </div>

      </section>


      {/* =====================================
          QUICK ACCESS
      ===================================== */}

      <section className="final-section">

        <div className="final-section-heading">

          <div>

            <span className="final-eyebrow">
              QUICK ACCESS
            </span>

            <h2>
              Everything you need, in one place
            </h2>

          </div>

          <p>
            Continue your Sakhi journey
          </p>

        </div>


        <div className="quick-access-grid">

          {quickActions.map((action, index) => (

            <div
              className={`quick-action-card ${action.className}`}
              key={index}
            >

              <div className="quick-action-icon">
                {action.icon}
              </div>

              <h3>
                {action.title}
              </h3>

              <p>
                {action.description}
              </p>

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


      {/* =====================================
          STATS
      ===================================== */}

      <section className="final-stats-grid">

        <div className="final-stat-card">

          <div className="stat-icon">
            🎯
          </div>

          <div>
            <span>
              Goals
            </span>

            <strong>
              4
            </strong>

            <small>
              Active goals
            </small>
          </div>

        </div>


        <div className="final-stat-card">

          <div className="stat-icon">
            📚
          </div>

          <div>
            <span>
              Learning
            </span>

            <strong>
              68%
            </strong>

            <small>
              Progress
            </small>
          </div>

        </div>


        <div
          className="final-stat-card clickable-stat"
          onClick={onOpenCareer}
        >

          <div className="stat-icon">
            💼
          </div>

          <div>
            <span>
              Career
            </span>

            <strong>
              12
            </strong>

            <small>
              Opportunities
            </small>
          </div>

        </div>


        <div className="final-stat-card">

          <div className="stat-icon">
            🌱
          </div>

          <div>
            <span>
              Growth
            </span>

            <strong>
              +24%
            </strong>

            <small>
              This month
            </small>
          </div>

        </div>

      </section>


      {/* =====================================
          LOWER DASHBOARD
      ===================================== */}

      <section className="final-lower-grid">


        {/* =====================================
            RECENT ACTIVITY
        ===================================== */}

        <div className="final-panel">

          <div className="panel-header">

            <div>

              <span className="final-eyebrow">
                ACTIVITY
              </span>

              <h2>
                Recent Activity
              </h2>

            </div>

          </div>


          <div className="activity-list">

            {activities.map((activity, index) => (

              <div
                className="activity-item"
                key={index}
              >

                <div className="activity-icon">
                  {activity.icon}
                </div>

                <div className="activity-content">

                  <h3>
                    {activity.title}
                  </h3>

                  <p>
                    {activity.description}
                  </p>

                </div>

                <span className="activity-time">
                  {activity.time}
                </span>

              </div>

            ))}

          </div>

        </div>


        {/* =====================================
            TODAY'S GOAL
        ===================================== */}

        <div className="final-panel goal-panel">

          <div className="panel-header">

            <div>

              <span className="final-eyebrow">
                YOUR GOAL
              </span>

              <h2>
                Today's Progress
              </h2>

            </div>

            <span className="goal-badge">
              3 / 5
            </span>

          </div>


          <div className="goal-content">

            <div className="goal-circle">

              <div>

                <strong>
                  60%
                </strong>

                <span>
                  Complete
                </span>

              </div>

            </div>


            <div className="goal-details">

              <h3>
                Keep moving forward 🌸
              </h3>

              <p>
                Complete two more activities
                to reach today's goal.
              </p>

              <button
                type="button"
                className="goal-button"
                onClick={onOpenCareer}
              >
                Continue Journey →
              </button>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          EMPOWERMENT BANNER
      ===================================== */}

      <section className="empowerment-banner">

        <div className="empowerment-icon">
          🌸
        </div>

        <div>

          <span className="final-eyebrow">
            SAKHI REMINDER
          </span>

          <h2>
            Your journey. Your choices. Your future.
          </h2>

          <p>
            Every small step you take today
            builds a stronger tomorrow.
          </p>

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