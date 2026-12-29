import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import "./sakhiTheme.css";
import {
  api,
  clearToken,
  getToken,
  setToken,
  setUnauthorizedHandler,
} from "./api/client";
import SafetyCenter from "./components/SafetyCenter";
import Contacts from "./components/Contacts";
import CareerDashboard from "./components/CareerDashboard";
import EntrepreneurshipDashboard from "./components/EntrepreneurshipDashboard";
import FinalDashboard from "./components/FinalDashboard";
import RightsHub from "./components/RightsHub";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import SakhiLogo from "./components/SakhiLogo";
import FakeCallModal from "./components/FakeCallModal";
import QuickCompanion from "./components/QuickCompanion";

const APP_PAGES = [
  "dashboard",
  "safety",
  "contacts",
  "rights",
  "career",
  "entrepreneurship",
];

function getInitialAppPage() {
  const hash = window.location.hash.replace(/^#/, "").trim().toLowerCase();
  return APP_PAGES.includes(hash) ? hash : "dashboard";
}

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(Boolean(getToken()));
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [toasts, setToasts] = useState([]);

  // Discreet Fake Call state
  const [fakeCallOpen, setFakeCallOpen] = useState(false);
  const [fakeCallerName, setFakeCallerName] = useState("Maa");
  const fakeCallTimerRef = useRef(null);

  const [editingProfile, setEditingProfile] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileData, setProfileData] = useState({ name: "", phone: "" });
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  const triggerFakeCall = useCallback((caller = "Maa", delayMs = 0) => {
    setFakeCallerName(caller);
    if (fakeCallTimerRef.current) {
      clearTimeout(fakeCallTimerRef.current);
      fakeCallTimerRef.current = null;
    }

    if (delayMs > 0) {
      fakeCallTimerRef.current = setTimeout(() => {
        setFakeCallOpen(true);
      }, delayMs);
    } else {
      setFakeCallOpen(true);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (fakeCallTimerRef.current) {
        clearTimeout(fakeCallTimerRef.current);
      }
    };
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (text, type = "info") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message: text, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const navigate = useCallback((nextPage) => {
    setMessage("");
    setPage(nextPage);
    if (APP_PAGES.includes(nextPage)) {
      window.location.hash = nextPage;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  const logout = useCallback(
    (toastMessage = null) => {
      clearToken();
      setUser(null);
      setLoginData({ email: "", password: "" });
      navigate("login");
      if (toastMessage) {
        notify(toastMessage, "info");
      }
    },
    [navigate, notify]
  );

  useEffect(() => {
    setUnauthorizedHandler(() => {
      logout("Your session expired. Please sign in again.");
    });
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  // Restore session on mount
  useEffect(() => {
    const token = getToken();
    if (!token) {
      return;
    }

    let active = true;
    async function restoreSession() {
      try {
        const data = await api.me();
        if (active) {
          setUser(data.user);
          setPage(getInitialAppPage());
        }
      } catch {
        if (active) {
          clearToken();
          setUser(null);
          setPage("login");
        }
      } finally {
        if (active) setBooting(false);
      }
    }

    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function handleHashChange() {
      if (!user) return;
      setPage(getInitialAppPage());
    }
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [user]);

  function handleLoginChange(event) {
    const { name, value } = event.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleLogin(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = await api.login(loginData);
      setToken(data.token);
      setUser(data.user);
      setLoginData({ email: "", password: "" });
      navigate(getInitialAppPage());
      notify(`Namaste, ${data.user.name}!`, "success");
    } catch (error) {
      setMessage(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  function handleRegisterChange(event) {
    const { name, value } = event.target;
    setRegisterData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleRegister(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const payload = {
        name: registerData.name.trim(),
        email: registerData.email.trim(),
        password: registerData.password,
        ...(registerData.phone.trim() ? { phone: registerData.phone.trim() } : {}),
      };
      const data = await api.register(payload);

      setRegisterData({ name: "", email: "", password: "", phone: "" });

      if (data.token && data.user) {
        setToken(data.token);
        setUser(data.user);
        navigate("dashboard");
        notify(`Welcome to Sakhi, ${data.user.name}!`, "success");
      } else {
        setMessage("Account created successfully. Please sign in.");
        setLoginData({ email: payload.email, password: "" });
        navigate("login");
      }
    } catch (error) {
      setMessage(error.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  function startEditProfile() {
    setProfileData({
      name: user?.name || "",
      phone: user?.phone || "",
    });
    setPasswordData({ currentPassword: "", newPassword: "" });
    setMessage("");
    setEditingProfile(true);
  }

  function cancelEditProfile() {
    setEditingProfile(false);
    setProfileData({ name: "", phone: "" });
    setPasswordData({ currentPassword: "", newPassword: "" });
    setMessage("");
  }

  async function saveProfile(event) {
    event.preventDefault();
    setProfileLoading(true);
    setMessage("");

    try {
      const data = await api.updateProfile({
        name: profileData.name.trim(),
        phone: profileData.phone.trim() || null,
      });
      setUser(data.user);
      setEditingProfile(false);
      notify("Profile updated successfully!", "success");
    } catch (error) {
      setMessage(error.message || "Unable to update profile");
    } finally {
      setProfileLoading(false);
    }
  }

  async function handleChangePassword(event) {
    event.preventDefault();
    setPasswordLoading(true);
    setMessage("");

    try {
      await api.changePassword(passwordData);
      setPasswordData({ currentPassword: "", newPassword: "" });
      notify("Password updated successfully!", "success");
    } catch (error) {
      setMessage(error.message || "Unable to update password");
    } finally {
      setPasswordLoading(false);
    }
  }

  if (booting) {
    return (
      <div className="sakhi-landing" style={{ display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center", color: "var(--sakhi-plum)" }}>
          <SakhiLogo size={64} variant="dark" />
          <p style={{ fontWeight: 700, marginTop: "14px", fontFamily: "var(--font-display)" }}>
            Opening your Sakhi space...
          </p>
        </div>
      </div>
    );
  }

  if (APP_PAGES.includes(page) && user) {
    return (
      <div className="app-shell">
        <nav className="navbar">
          <div
            className="brand"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("dashboard")}
          >
            <SakhiLogo size={40} variant="dark" />
            <div>
              <div className="brand-name">Sakhi · सखी</div>
              <div className="brand-tagline">Your Trusted Companion</div>
            </div>
          </div>

          <div className="navbar-right">
            <a href="tel:181" className="nav-helpline-chip">
              ☎ 181 Women Helpline
            </a>
            <button
              className="logout-button"
              onClick={() => logout("Signed out safely.")}
            >
              Logout
            </button>
          </div>
        </nav>

        <main className="dashboard-layout">
          <aside className="sidebar">
            <div className="sidebar-logo">
              <div>
                <strong>Namaste, {user.name?.split(" ")[0] || "Sakhi"}</strong>
                <span className="sidebar-subtitle">Your Safe Space</span>
              </div>
            </div>

            <div className="sidebar-menu">
              <button
                className={page === "dashboard" ? "active" : ""}
                onClick={() => navigate("dashboard")}
              >
                <span>⌂</span>
                <span>Home</span>
              </button>

              <button
                className={page === "safety" ? "active" : ""}
                onClick={() => navigate("safety")}
              >
                <span>🛡️</span>
                <span>Safety &amp; SOS</span>
              </button>

              <button
                className={page === "contacts" ? "active" : ""}
                onClick={() => navigate("contacts")}
              >
                <span>☎️</span>
                <span>Trusted Contacts</span>
              </button>

              <button
                className={page === "rights" ? "active" : ""}
                onClick={() => navigate("rights")}
              >
                <span>⚖️</span>
                <span>Know Your Rights</span>
              </button>

              <button
                className={page === "career" ? "active" : ""}
                onClick={() => navigate("career")}
              >
                <span>💼</span>
                <span>Career &amp; Mentors</span>
              </button>

              <button
                className={page === "entrepreneurship" ? "active" : ""}
                onClick={() => navigate("entrepreneurship")}
              >
                <span>🚀</span>
                <span>Entrepreneurship</span>
              </button>
            </div>

            <div className="sidebar-footer-tip">
              Need immediate help anywhere in India?
              <a href="tel:112">Dial 112 · 24×7 Emergency →</a>
            </div>
          </aside>

          <section className="dashboard-content">
            {editingProfile && (
              <div className="profile-modal-overlay">
                <div className="profile-modal">
                  <div className="profile-modal-header">
                    <div>
                      <span className="final-eyebrow">YOUR ACCOUNT</span>
                      <h2>Manage your profile</h2>
                      <p>Update your details or change your password.</p>
                    </div>

                    <button
                      type="button"
                      className="profile-close-button"
                      onClick={cancelEditProfile}
                      aria-label="Close profile dialog"
                    >
                      ×
                    </button>
                  </div>

                  <form className="profile-form" onSubmit={saveProfile}>
                    <div className="input-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={profileData.name}
                        onChange={(e) =>
                          setProfileData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Enter your name"
                        required
                      />
                    </div>

                    <div className="input-group">
                      <label>Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={profileData.phone}
                        onChange={(e) =>
                          setProfileData((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="10-digit phone number"
                        pattern="[0-9]{10}"
                        title="Phone number must contain exactly 10 digits"
                      />
                    </div>

                    <div className="profile-modal-actions">
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={cancelEditProfile}
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        className="primary-button"
                        disabled={profileLoading}
                      >
                        {profileLoading ? "Saving..." : "Save Profile"}
                      </button>
                    </div>
                  </form>

                  <hr
                    style={{
                      border: "none",
                      borderTop: "1px solid var(--sakhi-border)",
                      margin: "20px 0",
                    }}
                  />

                  <form className="profile-form" onSubmit={handleChangePassword}>
                    <strong style={{ fontSize: "14px", color: "var(--sakhi-plum)" }}>
                      Change Password
                    </strong>
                    <div className="input-group">
                      <label>Current Password</label>
                      <input
                        type="password"
                        value={passwordData.currentPassword}
                        onChange={(e) =>
                          setPasswordData((prev) => ({
                            ...prev,
                            currentPassword: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>New Password</label>
                      <input
                        type="password"
                        minLength={8}
                        placeholder="At least 8 characters"
                        value={passwordData.newPassword}
                        onChange={(e) =>
                          setPasswordData((prev) => ({
                            ...prev,
                            newPassword: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>

                    {message && <div className="message">{message}</div>}

                    <button
                      type="submit"
                      className="secondary-button"
                      disabled={passwordLoading}
                    >
                      {passwordLoading ? "Updating..." : "Update Password"}
                    </button>
                  </form>
                </div>
              </div>
            )}

            {page === "dashboard" ? (
              <FinalDashboard
                user={user}
                onOpenSafety={() => navigate("safety")}
                onOpenContacts={() => navigate("contacts")}
                onOpenRights={() => navigate("rights")}
                onOpenCareer={() => navigate("career")}
                onOpenEntrepreneurship={() => navigate("entrepreneurship")}
                onTriggerFakeCall={triggerFakeCall}
                onEditProfile={startEditProfile}
              />
            ) : page === "safety" ? (
              <SafetyCenter
                onOpenContacts={() => navigate("contacts")}
                onOpenRights={() => navigate("rights")}
                onTriggerFakeCall={triggerFakeCall}
                notify={notify}
              />
            ) : page === "contacts" ? (
              <Contacts notify={notify} />
            ) : page === "rights" ? (
              <RightsHub
                onOpenSafety={() => navigate("safety")}
                onTriggerFakeCall={() => triggerFakeCall("Maa", 0)}
              />
            ) : page === "career" ? (
              <CareerDashboard notify={notify} />
            ) : page === "entrepreneurship" ? (
              <EntrepreneurshipDashboard />
            ) : null}
          </section>
        </main>

        <Footer onNavigate={navigate} />

        {/* Mobile Thumb-Friendly Bottom Nav */}
        <nav className="sakhi-mobile-nav" aria-label="Mobile navigation">
          <button
            className={page === "dashboard" ? "active" : ""}
            onClick={() => navigate("dashboard")}
          >
            <span>⌂</span>
            <span>Home</span>
          </button>
          <button
            className={page === "safety" ? "active" : ""}
            onClick={() => navigate("safety")}
          >
            <span>🛡️</span>
            <span>SOS</span>
          </button>
          <button
            className={page === "rights" ? "active" : ""}
            onClick={() => navigate("rights")}
          >
            <span>⚖️</span>
            <span>Rights</span>
          </button>
          <button
            className={page === "career" ? "active" : ""}
            onClick={() => navigate("career")}
          >
            <span>💼</span>
            <span>Career</span>
          </button>
          <button
            className={page === "contacts" ? "active" : ""}
            onClick={() => navigate("contacts")}
          >
            <span>☎️</span>
            <span>Contacts</span>
          </button>
        </nav>

        <QuickCompanion
          onOpenSafety={() => navigate("safety")}
          onTriggerFakeCall={() => triggerFakeCall("Maa", 0)}
        />
        <FakeCallModal
          open={fakeCallOpen}
          callerName={fakeCallerName}
          onClose={() => setFakeCallOpen(false)}
        />
        <Toast toasts={toasts} onDismiss={dismissToast} />
      </div>
    );
  }

  /* PUBLIC LANDING + AUTH EXPERIENCE */
  return (
    <div className="sakhi-landing">
      {/* Instant Public Helplines — accessible WITHOUT signing in */}
      <div className="sakhi-public-helpline-strip">
        <span>Need help right now? Free 24×7 India Helplines:</span>
        <a href="tel:112">🚨 112 Emergency</a>
        <a href="tel:181">🤝 181 Women</a>
        <a href="tel:1091">👮‍♀️ 1091 Police</a>
        <a href="tel:1930">💻 1930 Cyber</a>
        <a href="tel:14416">💚 14416 Mental Health</a>
      </div>

      <main className="sakhi-landing-grid">
        {/* BRAND & MISSION PANEL */}
        <section className="sakhi-hero-panel">
          <div className="sakhi-hero-brand">
            <SakhiLogo size={56} variant="light" />
            <div>
              <h1>Sakhi</h1>
              <span>सखी · Your Trusted Companion</span>
            </div>
          </div>

          <span className="sakhi-hero-eyebrow">Safety · Rights · Growth · Sisterhood</span>

          <h2>
            Fearless by day.
            <br />
            Protected by night.
          </h2>

          <p>
            In Sanskrit, <em>Sakhi</em> means the friend who walks beside you.
            Carry live SOS alerts, a discreet fake call, simplified Indian legal
            rights, remote jobs, and real mentors — all inside one calm space.
          </p>

          <div className="sakhi-pillars">
            <div className="sakhi-pillar">
              <strong>🛡️ Live SOS &amp; Fake Call</strong>
              <span>GPS alerts via Call, SMS &amp; WhatsApp</span>
            </div>
            <div className="sakhi-pillar">
              <strong>⚖️ Know Your Rights</strong>
              <span>Zero FIR, POSH Act &amp; free legal aid</span>
            </div>
            <div className="sakhi-pillar">
              <strong>💼 Career &amp; Freelancing</strong>
              <span>Verified roles &amp; flexible remote gigs</span>
            </div>
            <div className="sakhi-pillar">
              <strong>🤝 1-on-1 Mentorship</strong>
              <span>Book guidance with women leaders</span>
            </div>
          </div>

          <div className="sakhi-hero-try">
            <button
              type="button"
              className="sakhi-ghost-btn"
              onClick={() => triggerFakeCall("Maa", 0)}
            >
              📞 Try Discreet Fake Call
            </button>
            <a href="tel:181" className="sakhi-ghost-btn">
              ☎ Dial 181 Women Helpline
            </a>
          </div>
        </section>

        {/* AUTH CARD */}
        <section className="sakhi-auth-box">
          <div className="auth-header">
            <span className="eyebrow">
              {page === "login" ? "WELCOME BACK" : "JOIN THE SISTERHOOD"}
            </span>
            <h2>
              {page === "login" ? "Sign in to Sakhi" : "Create your safe space"}
            </h2>
            <p>
              {page === "login"
                ? "Your safety network, rights guide, and career hub await."
                : "Free forever. Built with care for women across India."}
            </p>
          </div>

          {page === "login" ? (
            <form className="auth-form" onSubmit={handleLogin}>
              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={handleLoginChange}
                  required
                />
              </div>

              {message && <div className="message">{message}</div>}

              <button type="submit" className="primary-button" disabled={loading}>
                {loading ? "Signing in..." : "Sign In to Sakhi"}
              </button>
            </form>
          ) : (
            <form className="auth-form" onSubmit={handleRegister}>
              <div className="input-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={registerData.name}
                  onChange={handleRegisterChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={registerData.email}
                  onChange={handleRegisterChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Phone (optional)</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  value={registerData.phone}
                  onChange={handleRegisterChange}
                  pattern="[0-9]{10}"
                  title="Phone number must contain exactly 10 digits"
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="At least 8 characters"
                  value={registerData.password}
                  onChange={handleRegisterChange}
                  minLength={8}
                  required
                />
              </div>

              {message && <div className="message">{message}</div>}

              <button type="submit" className="primary-button" disabled={loading}>
                {loading ? "Creating account..." : "Create Free Account"}
              </button>
            </form>
          )}

          <div className="auth-switch">
            {page === "login" ? (
              <>
                New to Sakhi?{" "}
                <button onClick={() => navigate("register")}>
                  Create your space
                </button>
              </>
            ) : (
              <>
                Already part of Sakhi?{" "}
                <button onClick={() => navigate("login")}>Sign in</button>
              </>
            )}
          </div>
        </section>
      </main>

      <FakeCallModal
        open={fakeCallOpen}
        callerName={fakeCallerName}
        onClose={() => setFakeCallOpen(false)}
      />
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
