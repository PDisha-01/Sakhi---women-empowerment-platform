import { useCallback, useEffect, useState } from "react";
import "./App.css";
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
import Footer from "./components/Footer";
import Toast from "./components/Toast";

const APP_PAGES = ["dashboard", "safety", "contacts", "career", "entrepreneurship"];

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

  // Sync browser back/forward hash navigation
  useEffect(() => {
    function handleHashChange() {
      if (!user) return;
      const hashPage = getInitialAppPage();
      setPage(hashPage);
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
      notify(`Welcome back, ${data.user.name}!`, "success");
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

      // Auto sign-in if token is returned
      if (data.token && data.user) {
        setToken(data.token);
        setUser(data.user);
        navigate("dashboard");
        notify(`Welcome to Sakhi, ${data.user.name}! 🌸`, "success");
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
      <div className="auth-page" style={{ display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center", color: "#5b1028" }}>
          <div className="brand-icon large" style={{ margin: "0 auto 14px" }}>
            S
          </div>
          <p style={{ fontWeight: 600 }}>Loading your Sakhi workspace...</p>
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
            <div className="brand-icon">S</div>
            <div>
              <div className="brand-name">Sakhi</div>
              <div className="brand-tagline">Empower. Connect. Protect.</div>
            </div>
          </div>

          <button className="logout-button" onClick={() => logout("Signed out safely.")}>
            Logout
          </button>
        </nav>

        <main className="dashboard-layout">
          <aside className="sidebar">
            <div className="sidebar-logo">
              <div>
                <strong>{user.name?.split(" ")[0] || "Welcome"}</strong>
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
                <span>🛡</span>
                <span>Safety Hub</span>
              </button>

              <button
                className={page === "contacts" ? "active" : ""}
                onClick={() => navigate("contacts")}
              >
                <span>☎</span>
                <span>Emergency Contacts</span>
              </button>

              <button
                className={page === "career" ? "active" : ""}
                onClick={() => navigate("career")}
              >
                <span>💼</span>
                <span>Career</span>
              </button>

              <button
                className={page === "entrepreneurship" ? "active" : ""}
                onClick={() => navigate("entrepreneurship")}
              >
                <span>🚀</span>
                <span>Entrepreneurship</span>
              </button>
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

                  <hr style={{ border: "none", borderTop: "1px solid #f4d6e1", margin: "20px 0" }} />

                  <form className="profile-form" onSubmit={handleChangePassword}>
                    <strong style={{ fontSize: "14px", color: "#5b1028" }}>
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
                onOpenCareer={() => navigate("career")}
                onOpenEntrepreneurship={() => navigate("entrepreneurship")}
                onEditProfile={startEditProfile}
              />
            ) : page === "safety" ? (
              <SafetyCenter
                onOpenContacts={() => navigate("contacts")}
                notify={notify}
              />
            ) : page === "contacts" ? (
              <Contacts notify={notify} />
            ) : page === "career" ? (
              <CareerDashboard notify={notify} />
            ) : page === "entrepreneurship" ? (
              <EntrepreneurshipDashboard />
            ) : null}
          </section>
        </main>

        <Footer onNavigate={navigate} />
        <Toast toasts={toasts} onDismiss={dismissToast} />
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-decoration decoration-one" />
      <div className="auth-decoration decoration-two" />

      <main className="auth-container">
        <section className="brand-panel">
          <div className="brand-large">
            <div className="brand-icon large">S</div>
            <h1>Sakhi</h1>
            <p>Empower. Connect. Protect.</p>
          </div>

          <div className="brand-message">
            <h2>
              A safer digital space,
              <br />
              designed for women.
            </h2>
            <p>
              Sakhi brings personal safety, emergency SOS, career discovery,
              freelancing, mentorship, and entrepreneurship together in one place.
            </p>
          </div>

          <div className="brand-points">
            <span>✓ Safe</span>
            <span>✓ Supportive</span>
            <span>✓ Empowering</span>
          </div>
        </section>

        <section className="auth-card">
          <div className="auth-header">
            <span className="eyebrow">
              {page === "login" ? "WELCOME BACK" : "JOIN SAKHI"}
            </span>
            <h2>
              {page === "login" ? "Sign in to your account" : "Create your account"}
            </h2>
            <p>
              {page === "login"
                ? "Continue your Sakhi journey."
                : "Create your safe space with Sakhi."}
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
                {loading ? "Signing in..." : "Sign In"}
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
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>
          )}

          <div className="auth-switch">
            {page === "login" ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  onClick={() => {
                    navigate("register");
                  }}
                >
                  Create one
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => {
                    navigate("login");
                  }}
                >
                  Sign in
                </button>
              </>
            )}
          </div>
        </section>
      </main>

      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
