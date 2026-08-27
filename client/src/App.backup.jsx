import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://sakhi-women-empowerment-platform-tc.vercel.app/api";

function App() {
  const [page, setPage] = useState("login");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);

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

  useEffect(() => {
    const token = localStorage.getItem("sakhi_token");

    if (token) {
      loadProfile(token);
    }
  }, []);

  async function loadProfile(token) {
    try {
      const response = await fetch(`${API_URL}/users/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        localStorage.removeItem("sakhi_token");
        return;
      }

      setUser(data.user);
      setPage("dashboard");
    } catch (error) {
      console.error("Profile error:", error);
    }
  }

  function handleLoginChange(event) {
    setLoginData({
      ...loginData,
      [event.target.name]: event.target.value,
    });
  }

  function handleRegisterChange(event) {
    setRegisterData({
      ...registerData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleLogin(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed");
        return;
      }

      localStorage.setItem("sakhi_token", data.token);

      setUser(data.user);
      setPage("dashboard");
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to Sakhi server");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registerData),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Registration failed");
        return;
      }

      setMessage(
        "Account created successfully. Please login."
      );

      setLoginData({
        email: registerData.email,
        password: "",
      });

      setPage("login");

      setRegisterData({
        name: "",
        email: "",
        password: "",
        phone: "",
      });
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to Sakhi server");
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("sakhi_token");

    setUser(null);

    setLoginData({
      email: "",
      password: "",
    });

    setPage("login");
  }

  if (page === "dashboard" && user) {
    return (
      <div className="app-shell">
        <nav className="navbar">
          <div className="brand">
            <div className="brand-icon">S</div>

            <div>
              <div className="brand-name">Sakhi</div>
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

        <main className="dashboard">
          <section className="welcome-card">
            <div className="welcome-content">
              <span className="eyebrow">
                WELCOME TO SAKHI
              </span>

              <h1>
                Hello, {user.name || "Sakhi"}!
              </h1>

              <p>
                Your safe and supportive digital space
                starts here.
              </p>
            </div>

            <div className="welcome-symbol">
              S
            </div>
          </section>

          <section className="profile-card">
            <div className="section-header">
              <div>
                <span className="eyebrow">
                  YOUR PROFILE
                </span>

                <h2>Personal Information</h2>
              </div>

              <div className="profile-avatar">
                {user.name
                  ? user.name.charAt(0).toUpperCase()
                  : "S"}
              </div>
            </div>

            <div className="profile-grid">
              <div className="profile-field">
                <span>Name</span>
                <strong>{user.name}</strong>
              </div>

              <div className="profile-field">
                <span>Email</span>
                <strong>{user.email}</strong>
              </div>

              <div className="profile-field">
                <span>Phone</span>
                <strong>
                  {user.phone || "Not provided"}
                </strong>
              </div>

              <div className="profile-field">
                <span>Role</span>
                <strong>{user.role}</strong>
              </div>
            </div>
          </section>

          <section className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">♥</div>

              <h3>Safety</h3>

              <p>
                Access tools designed to help you
                stay safe and connected.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">✦</div>

              <h3>Empowerment</h3>

              <p>
                Discover resources and opportunities
                built for women.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">◎</div>

              <h3>Community</h3>

              <p>
                Build meaningful connections and
                find support.
              </p>
            </div>
          </section>
        </main>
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
            <div className="brand-icon large">
              S
            </div>

            <h1>Sakhi</h1>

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
              Sakhi brings safety, empowerment,
              community and opportunity together
              in one place.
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

          {page === "login" ? (
            <form
              className="auth-form"
              onSubmit={handleLogin}
            >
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
            <form
              className="auth-form"
              onSubmit={handleRegister}
            >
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
                <label>Phone</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  value={registerData.phone}
                  onChange={handleRegisterChange}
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