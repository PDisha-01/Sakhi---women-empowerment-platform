import { useState } from "react";
import "./SafetyCenter.css";

function SafetyCenter({ onOpenContacts }) {
  const [locationMessage, setLocationMessage] = useState("");

  function shareLocation() {
    setLocationMessage("Getting your location...");

    if (!navigator.geolocation) {
      setLocationMessage("Location is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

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
        } catch (error) {
          console.error("Share location error:", error);

          setLocationMessage(
            "Location found. You can copy the location link."
          );

          try {
            await navigator.clipboard.writeText(locationUrl);
          } catch (clipboardError) {
            console.error("Clipboard error:", clipboardError);
          }
        }
      },
      (error) => {
        console.error("Location error:", error);

        if (error.code === 1) {
          setLocationMessage(
            "Location permission was denied. Please allow location access."
          );
        } else if (error.code === 2) {
          setLocationMessage(
            "Unable to determine your location."
          );
        } else {
          setLocationMessage(
            "Unable to get your location. Please try again."
          );
        }
      }
    );
  }

  function scrollToResources() {
    const resources = document.getElementById("safety-resources");

    if (resources) {
      resources.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  return (
    <div className="safety-center">

      {/* PAGE HEADER */}
      <section className="safety-header">
        <div>
          <span className="safety-eyebrow">
            SAFETY CENTER
          </span>

          <h2>
            Your safety comes first.
          </h2>

          <p>
            Quick access to emergency support and important
            safety actions.
          </p>
        </div>

        <div className="safety-header-icon">
          🛡️
        </div>
      </section>

      {/* EMERGENCY SOS */}
      <section className="sos-card">

        <div className="sos-content">
          <span className="sos-eyebrow">
            EMERGENCY
          </span>

          <h3>
            Need immediate help?
          </h3>

          <p>
            Use the SOS button to quickly activate your
            emergency alert.
          </p>
        </div>

        <button
          className="sos-button"
          onClick={() => {
            alert("SOS feature will be connected here.");
          }}
        >
          🚨 &nbsp; EMERGENCY SOS
        </button>

      </section>

      {/* QUICK HELP */}
      <section className="quick-help">

        <span className="safety-eyebrow">
          QUICK HELP
        </span>

        <h2>
          Emergency Services
        </h2>

        <div className="emergency-services">

          <a
            href="tel:112"
            className="service-card"
          >
            <div className="service-icon">
              🚨
            </div>

            <div>
              <strong>
                Emergency
              </strong>

              <span>
                112
              </span>
            </div>
          </a>

          <a
            href="tel:100"
            className="service-card"
          >
            <div className="service-icon">
              👮
            </div>

            <div>
              <strong>
                Police
              </strong>

              <span>
                100
              </span>
            </div>
          </a>

          <a
            href="tel:108"
            className="service-card"
          >
            <div className="service-icon">
              🚑
            </div>

            <div>
              <strong>
                Ambulance
              </strong>

              <span>
                108
              </span>
            </div>
          </a>

        </div>
      </section>

      {/* THREE SAFETY FEATURES */}
      <section className="safety-feature-grid">

        {/* TRUSTED CONTACTS */}
        <div className="feature-card">

          <div className="feature-icon">
            👥
          </div>

          <h3>
            Trusted Contacts
          </h3>

          <p>
            Add people you trust so they can be
            contacted during an emergency.
          </p>

          <button
            className="feature-button"
            onClick={onOpenContacts}
          >
            Add Contact
          </button>

        </div>

        {/* SHARE LOCATION */}
        <div className="feature-card">

          <div className="feature-icon">
            📍
          </div>

          <h3>
            Share Location
          </h3>

          <p>
            Quickly share your current location
            with a trusted person.
          </p>

          <button
            className="feature-button"
            onClick={shareLocation}
          >
            Share Location
          </button>

          {locationMessage && (
            <div className="location-message">
              {locationMessage}
            </div>
          )}

        </div>

        {/* SAFETY RESOURCES */}
        <div className="feature-card">

          <div className="feature-icon">
            📖
          </div>

          <h3>
            Safety Resources
          </h3>

          <p>
            Learn practical safety tips and
            emergency procedures.
          </p>

          <button
            className="feature-button"
            onClick={scrollToResources}
          >
            View Resources
          </button>

        </div>

      </section>

      {/* SAFETY RESOURCES */}
      <section
        id="safety-resources"
        className="resources-section"
      >

        <div className="resources-header">

          <span className="safety-eyebrow">
            SAFETY GUIDE
          </span>

          <h2>
            Safety Resources
          </h2>

          <p>
            Helpful information to keep you prepared
            in different situations.
          </p>

        </div>

        <div className="resources-grid">

          <article className="resource-card">

            <div className="resource-icon">
              🏠
            </div>

            <div>
              <h3>
                Personal Safety
              </h3>

              <p>
                Stay aware of your surroundings,
                keep your phone accessible and
                inform someone you trust about
                your whereabouts.
              </p>
            </div>

          </article>

          <article className="resource-card">

            <div className="resource-icon">
              🚶‍♀️
            </div>

            <div>
              <h3>
                While Travelling
              </h3>

              <p>
                Prefer well-lit routes, keep emergency
                contacts available and share your
                journey with someone you trust.
              </p>
            </div>

          </article>

          <article className="resource-card">

            <div className="resource-icon">
              📱
            </div>

            <div>
              <h3>
                Emergency Preparedness
              </h3>

              <p>
                Keep important numbers saved and make
                sure your emergency contacts are
                always up to date.
              </p>
            </div>

          </article>

          <article className="resource-card">

            <div className="resource-icon">
              🆘
            </div>

            <div>
              <h3>
                During an Emergency
              </h3>

              <p>
                Move toward a safe location, contact
                emergency services and alert someone
                you trust as soon as possible.
              </p>
            </div>

          </article>

        </div>

      </section>

    </div>
  );
}

export default SafetyCenter;