import { useEffect, useState } from "react";
import "./App.css";
import SafetyCenter from "./components/SafetyCenter";
import Contacts from "./components/Contacts";
import CareerDashboard from "./components/CareerDashboard";
import EntrepreneurshipDashboard from "./components/EntrepreneurshipDashboard";
import FinalDashboard from "./components/FinalDashboard";
import Footer from "./components/Footer";

const API_URL = "https://sakhi-women-empowerment-platform-tc.vercel.app";

function App() {
  const [page, setPage] = useState("login");

  const [user, setUser] = useState(null);

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const [editingProfile, setEditingProfile] = useState(false);

  const [profileLoading, setProfileLoading] = useState(false);

  const [profileData, setProfileData] = useState({
    name: "",
    phone: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  // ==========================================
  // CHECK EXISTING LOGIN
  // ==========================================

  useEffect(() => {
    const token = localStorage.getItem("sakhi_token");

    if (!token) {
      return;
    }

    fetchUser(token);
  }, []);

  // ==========================================
  // GET CURRENT USER
  // ==========================================

  async function fetchUser(token) {
    try {
      const response = await fetch(
        `${API_URL}/api/users/me`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        localStorage.removeItem("sakhi_token");
        setUser(null);
        setPage("login");
        return;
      }

      setUser(data.user);
      setPage("dashboard");
    } catch (error) {
      console.error("Unable to fetch user:", error);
    }
  }

  // ==========================================
  // LOGIN
  // ==========================================

  function handleLoginChange(event) {
    const { name, value } = event.target;

    setLoginData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleLogin(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(loginData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed");
        return;
      }

      localStorage.setItem(
        "sakhi_token",
        data.token
      );

      setUser(data.user || null);

      setLoginData({
        email: "",
        password: "",
      });

      // Get complete profile from backend
      await fetchUser(data.token);

      setMessage("");
    } catch (error) {
      console.error("Login error:", error);

      setMessage(
        "Unable to connect to Sakhi server"
      );
    } finally {
      setLoading(false);
    }
  }

  // ==========================================
  // REGISTER
  // ==========================================

  function handleRegisterChange(event) {
    const { name, value } = event.target;

    setRegisterData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleRegister(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(registerData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          data.message || "Registration failed"
        );
        return;
      }

      setMessage(
        "Account created successfully. Please sign in."
      );

      setLoginData({
        email: registerData.email,
        password: "",
      });

      setRegisterData({
        name: "",
        email: "",
        password: "",
        phone: "",
      });

      setTimeout(() => {
        setPage("login");
        setMessage("");
      }, 1200);
    } catch (error) {
      console.error("Registration error:", error);

      setMessage(
        "Unable to connect to Sakhi server"
      );
    } finally {
      setLoading(false);
    }
  }

  // ==========================================
  // LOGOUT
  // ==========================================

  function logout() {
    localStorage.removeItem("sakhi_token");

    setUser(null);

    setLoginData({
      email: "",
      password: "",
    });

    setPage("login");
    setMessage("");
  }

  // ==========================================
  // START EDIT PROFILE
  // ==========================================

  function startEditProfile() {
    setProfileData({
      name: user?.name || "",
      phone: user?.phone || "",
    });

    setMessage("");

    setEditingProfile(true);
  }

  // ==========================================
  // PROFILE INPUT CHANGE
  // ==========================================

  function handleProfileChange(event) {
    const { name, value } = event.target;

    setProfileData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // ==========================================
  // CANCEL PROFILE EDIT
  // ==========================================

  function cancelEditProfile() {
    setEditingProfile(false);

    setProfileData({
      name: "",
      phone: "",
    });

    setMessage("");
  }

  // ==========================================
  // SAVE PROFILE
  // ==========================================

  async function saveProfile(event) {
    event.preventDefault();

    const token =
      localStorage.getItem("sakhi_token");

    if (!token) {
      setMessage(
        "Your session has expired. Please login again."
      );

      logout();

      return;
    }

    setProfileLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/api/users/me`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: profileData.name.trim(),
            phone: profileData.phone.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (data.errors?.length > 0) {
          setMessage(
            data.errors[0].message ||
              "Invalid profile information"
          );
        } else {
          setMessage(
            data.message ||
              "Unable to update profile"
          );
        }

        return;
      }

      setUser(data.user);

      setEditingProfile(false);

      setMessage(
        "Profile updated successfully!"
      );

      setProfileData({
        name: "",
        phone: "",
      });
    } catch (error) {
      console.error(
        "Profile update error:",
        error
      );

      setMessage(
        "Unable to connect to Sakhi server"
      );
    } finally {
      setProfileLoading(false);
    }
  }

  // ==========================================
  // DASHBOARD
  // ==========================================

  if (
  (page === "dashboard" ||
    page === "safety" ||
    page === "contacts" ||
    page === "career" ||
    page === "entrepreneurship") &&
  user
) {
    return (
      <div className="app-shell">

        {/* NAVBAR */}

        <nav className="navbar">

          <div className="brand">

            <div className="brand-icon">
              S
            </div>

            <div>
              <div className="brand-name">
                Sakhi
              </div>

              <div className="brand-tagline">
                Empower. Connect. Protect.
              </div>
            </div>

          </div>

          <button
            className="logout-button"
            onClick={logout}
          >
            Logout
          </button>

        </nav>

        <main className="dashboard-layout">

  {/* SIDEBAR */}

  <aside className="sidebar">

    <div className="sidebar-logo">

      <div>
        <strong>lets begin</strong>
      </div>

    </div>

    <div className="sidebar-menu">

      <button
        className={page === "dashboard" ? "active" : ""}
        onClick={() => setPage("dashboard")}
      >
        <span>⌂</span>
        <span>Home</span>
      </button>

      <button
        className={page === "safety" ? "active" : ""}
        onClick={() => setPage("safety")}
      >
        <span>🛡</span>
        <span>Safety Hub</span>
      </button>

      <button
        className={page === "contacts" ? "active" : ""}
        onClick={() => setPage("contacts")}
      >
        <span>☎</span>
        <span>Emergency Contacts</span>
      </button>

      <button
        className={page === "career" ? "active" : ""}
        onClick={() => setPage("career")}
      >
        <span>💼</span>
        <span>Career</span>
      </button>

      <button
        className={page === "entrepreneurship" ? "active" : ""}
        onClick={() => setPage("entrepreneurship")}
      >
        <span>🚀</span>
        <span>Entrepreneurship</span>
      </button>

    </div>

  </aside>


  {/* RIGHT SIDE CONTENT */}

  <section className="dashboard-content">
{editingProfile && (
  <div className="profile-modal-overlay">

    <div className="profile-modal">

      <div className="profile-modal-header">

        <div>
          <span className="final-eyebrow">
            YOUR PROFILE
          </span>

          <h2>
            Complete your profile
          </h2>

          <p>
            Keep your Sakhi profile up to date.
          </p>
        </div>

        <button
          type="button"
          className="profile-close-button"
          onClick={cancelEditProfile}
        >
          ×
        </button>

      </div>

      <form
        className="profile-form"
        onSubmit={saveProfile}
      >

        <div className="input-group">

          <label>
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={profileData.name}
            onChange={handleProfileChange}
            placeholder="Enter your name"
            required
          />

        </div>

        <div className="input-group">

          <label>
            Phone
          </label>

          <input
            type="tel"
            name="phone"
            value={profileData.phone}
            onChange={handleProfileChange}
            placeholder="10-digit phone number"
            pattern="[0-9]{10}"
            title="Phone number must contain exactly 10 digits"
          />

        </div>

        {message && (
          <div className="message">
            {message}
          </div>
        )}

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
            {profileLoading
              ? "Saving..."
              : "Save Profile"}
          </button>

        </div>

      </form>

    </div>

  </div>
)}
   {page === "dashboard" ? (

  <FinalDashboard
    user={user}

    onOpenSafety={() => {
      setMessage("");
      setPage("safety");
    }}

    onOpenContacts={() => {
      setMessage("");
      setPage("contacts");
    }}

    onOpenCareer={() => {
      setMessage("");
      setPage("career");
    }}

    onOpenEntrepreneurship={() => {
      setMessage("");
      setPage("entrepreneurship");
    }}

    onEditProfile={startEditProfile}
  />

) : page === "safety" ? (

      <SafetyCenter
        onOpenContacts={() => setPage("contacts")}
      />

    ) : page === "contacts" ? (

      <Contacts />

    ) : page === "career" ? (

      <CareerDashboard
        onFindJobs={() => {
          alert("Job opportunities section coming next.");
        }}
      />

    ) : page === "entrepreneurship" ? (

      <EntrepreneurshipDashboard />

    ) : null}

  </section>

</main>
<Footer />
      </div>
    );
  }

  // ==========================================
  // LOGIN / REGISTER PAGE
  // ==========================================

  return (
    <div className="auth-page">

      <div className="auth-decoration decoration-one" />

      <div className="auth-decoration decoration-two" />

      <main className="auth-container">

        {/* BRAND PANEL */}

        <section className="brand-panel">

          <div className="brand-large">

            <div className="brand-icon large">
              S
            </div>

            <h1>
              Sakhi
            </h1>

            <p>
              Empower. Connect. Protect.
            </p>

          </div>

          <div className="brand-message">

            <h2>
              A safer digital space,
              <br />
              designed for women.
            </h2>

            <p>
              Sakhi brings safety,
              empowerment, community
              and opportunity together
              in one place.
            </p>

          </div>

          <div className="brand-points">

            <span>
              ✓ Safe
            </span>

            <span>
              ✓ Supportive
            </span>

            <span>
              ✓ Empowering
            </span>

          </div>

        </section>

        {/* AUTH CARD */}

        <section className="auth-card">

          <div className="auth-header">

            <span className="eyebrow">
              {page === "login"
                ? "WELCOME BACK"
                : "JOIN SAKHI"}
            </span>

            <h2>
              {page === "login"
                ? "Sign in to your account"
                : "Create your account"}
            </h2>

            <p>
              {page === "login"
                ? "Continue your Sakhi journey."
                : "Create your safe space with Sakhi."}
            </p>

          </div>

          {/* LOGIN */}

          {page === "login" ? (
            <form
              className="auth-form"
              onSubmit={handleLogin}
            >

              <div className="input-group">

                <label>
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={
                    loginData.email
                  }
                  onChange={
                    handleLoginChange
                  }
                  required
                />

              </div>

              <div className="input-group">

                <label>
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={
                    loginData.password
                  }
                  onChange={
                    handleLoginChange
                  }
                  required
                />

              </div>

              {message && (
                <div className="message">
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="primary-button"
                disabled={loading}
              >
                {loading
                  ? "Signing in..."
                  : "Sign In"}
              </button>

            </form>
          ) : (
            /* REGISTER */

            <form
              className="auth-form"
              onSubmit={handleRegister}
            >

              <div className="input-group">

                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={
                    registerData.name
                  }
                  onChange={
                    handleRegisterChange
                  }
                  required
                />

              </div>

              <div className="input-group">

                <label>
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={
                    registerData.email
                  }
                  onChange={
                    handleRegisterChange
                  }
                  required
                />

              </div>

              <div className="input-group">

                <label>
                  Phone
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  value={
                    registerData.phone
                  }
                  onChange={
                    handleRegisterChange
                  }
                  pattern="[0-9]{10}"
                  title="Phone number must contain exactly 10 digits"
                />

              </div>

              <div className="input-group">

                <label>
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  placeholder="At least 8 characters"
                  value={
                    registerData.password
                  }
                  onChange={
                    handleRegisterChange
                  }
                  minLength={8}
                  required
                />

              </div>

              {message && (
                <div className="message">
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="primary-button"
                disabled={loading}
              >
                {loading
                  ? "Creating account..."
                  : "Create Account"}
              </button>

            </form>
          )}

          {/* AUTH SWITCH */}

          <div className="auth-switch">

            {page === "login" ? (
              <>
                Don't have an account?

                <button
                  onClick={() => {
                    setPage("register");
                    setMessage("");
                  }}
                >
                  Create one
                </button>
              </>
            ) : (
              <>
                Already have an account?

                <button
                  onClick={() => {
                    setPage("login");
                    setMessage("");
                  }}
                >
                  Sign in
                </button>
              </>
            )}

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;