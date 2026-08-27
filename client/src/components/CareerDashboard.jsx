
import { useEffect, useState } from "react";
import "./CareerDashboard.css";

const API_URL = "https://sakhi-women-empowerment-platform-tczc-66owadqlq.vercel.app";

function CareerDashboard() {
  const [activeSection, setActiveSection] = useState("overview");

  const [jobs, setJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [jobsError, setJobsError] = useState("");

  const [freelanceOpportunities, setFreelanceOpportunities] = useState([]);
  const [freelanceLoading, setFreelanceLoading] = useState(false);
  const [freelanceError, setFreelanceError] = useState("");

  const [mentors, setMentors] = useState([]);
const [mentorsLoading, setMentorsLoading] = useState(false);
const [mentorsError, setMentorsError] = useState("");

  const sections = {
    overview: {
      title: "Build your future with Sakhi.",
      description:
        "Discover jobs, develop new skills, connect with mentors and explore opportunities designed to help you grow.",
    },

    jobs: {
      title: "Find Jobs",
      description:
        "Explore internships, part-time jobs and full-time opportunities matching your skills and interests.",
    },

    freelancing: {
      title: "Freelancing",
      description:
        "Discover flexible freelance opportunities and turn your skills into meaningful income.",
    },

    skills: {
      title: "Skills & Learning",
      description:
        "Improve your technical and professional skills through courses, learning resources and practical guidance.",
    },

    mentorship: {
      title: "Mentorship",
      description:
        "Connect with experienced professionals who can guide you through your career journey.",
    },
  };

  const currentSection = sections[activeSection];

 useEffect(() => {
  if (activeSection === "jobs") {
    loadJobs();
  }

  if (activeSection === "freelancing") {
    loadFreelanceOpportunities();
  }

  if (activeSection === "mentorship") {
    loadMentors();
  }
}, [activeSection]);

  async function loadJobs() {
    try {
      setJobsLoading(true);
      setJobsError("");

      const token = localStorage.getItem("sakhi_token");

      if (!token) {
        throw new Error("Please login again.");
      }

      const response = await fetch(`${API_URL}/api/jobs`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load jobs.");
      }

      setJobs(data.jobs || []);
    } catch (error) {
      console.error("Load jobs error:", error);
      setJobsError(error.message || "Unable to load jobs.");
    } finally {
      setJobsLoading(false);
    }
  }

  async function loadFreelanceOpportunities() {
    try {
      setFreelanceLoading(true);
      setFreelanceError("");

      const token = localStorage.getItem("sakhi_token");

      if (!token) {
        throw new Error("Please login again.");
      }

      const response = await fetch(`${API_URL}/api/freelancing`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load freelance opportunities."
        );
      }

      setFreelanceOpportunities(data.opportunities || []);
    } catch (error) {
      console.error(
        "Load freelance opportunities error:",
        error
      );

      setFreelanceError(
        error.message ||
          "Unable to load freelance opportunities."
      );
    } finally {
      setFreelanceLoading(false);
    }
  }

  async function loadMentors() {
  try {
    setMentorsLoading(true);
    setMentorsError("");

    const token = localStorage.getItem("sakhi_token");

    if (!token) {
      throw new Error("Please login again.");
    }

    const response = await fetch(`${API_URL}/api/mentors`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to load mentors.");
    }

    setMentors(data.mentors || []);
  } catch (error) {
    console.error("Load mentors error:", error);
    setMentorsError(
      error.message || "Unable to load mentors."
    );
  } finally {
    setMentorsLoading(false);
  }
}
  function openJobs() {
    setActiveSection("jobs");
  }

  return (
    <div className="career-dashboard">

      {/* HEADER */}

      <section className="career-header">

        <div>
          <span className="career-eyebrow">
            CAREER & OPPORTUNITIES
          </span>

          <h1>
            Build your future with Sakhi.
          </h1>

          <p>
            Discover opportunities, build skills and
            connect with people who can help you grow.
          </p>
        </div>

        <div className="career-header-icon">
          💼
        </div>

      </section>


      {/* QUICK NAVIGATION */}

      <section className="career-quick-nav">

        <button
          type="button"
          className={
            activeSection === "jobs"
              ? "career-quick-card active"
              : "career-quick-card"
          }
          onClick={() => setActiveSection("jobs")}
        >
          <span className="quick-icon">🔎</span>

          <div>
            <strong>Find Jobs</strong>
            <small>Explore opportunities</small>
          </div>
        </button>


        <button
          type="button"
          className={
            activeSection === "skills"
              ? "career-quick-card active"
              : "career-quick-card"
          }
          onClick={() => setActiveSection("skills")}
        >
          <span className="quick-icon">🎓</span>

          <div>
            <strong>Learn Skills</strong>
            <small>Grow your expertise</small>
          </div>
        </button>


        <button
          type="button"
          className={
            activeSection === "mentorship"
              ? "career-quick-card active"
              : "career-quick-card"
          }
          onClick={() => setActiveSection("mentorship")}
        >
          <span className="quick-icon">🤝</span>

          <div>
            <strong>Mentorship</strong>
            <small>Get career guidance</small>
          </div>
        </button>

      </section>


      {/* MAIN CAREER AREA */}

      <section className="career-main">

        {/* SIDEBAR */}

        <aside className="career-sidebar">

          <div className="sidebar-title">
            Career Hub
          </div>

          <button
            type="button"
            className={
              activeSection === "overview"
                ? "sidebar-button active"
                : "sidebar-button"
            }
            onClick={() => setActiveSection("overview")}
          >
            🏠 Overview
          </button>

          <button
            type="button"
            className={
              activeSection === "jobs"
                ? "sidebar-button active"
                : "sidebar-button"
            }
            onClick={() => setActiveSection("jobs")}
          >
            🔎 Find Jobs
          </button>

          <button
            type="button"
            className={
              activeSection === "freelancing"
                ? "sidebar-button active"
                : "sidebar-button"
            }
            onClick={() => setActiveSection("freelancing")}
          >
            💻 Freelancing
          </button>

          <button
            type="button"
            className={
              activeSection === "skills"
                ? "sidebar-button active"
                : "sidebar-button"
            }
            onClick={() => setActiveSection("skills")}
          >
            🎓 Skills & Learning
          </button>

          <button
            type="button"
            className={
              activeSection === "mentorship"
                ? "sidebar-button active"
                : "sidebar-button"
            }
            onClick={() => setActiveSection("mentorship")}
          >
            🤝 Mentorship
          </button>

        </aside>


        {/* CONTENT */}

        <div className="career-content">

          <div className="career-content-header">

            <div>
              <span className="career-eyebrow">
                {activeSection === "overview"
                  ? "YOUR CAREER SPACE"
                  : currentSection.title.toUpperCase()}
              </span>

              <h2>
                {currentSection.title}
              </h2>

              <p>
                {currentSection.description}
              </p>
            </div>

          </div>


          {/* OVERVIEW */}

          {activeSection === "overview" && (

            <div className="career-overview">

              <div className="career-feature-card">

                <div className="feature-icon">
                  🔎
                </div>

                <h3>
                  Discover Opportunities
                </h3>

                <p>
                  Find internships, jobs and other
                  opportunities that can help you take
                  the next step in your career.
                </p>

                <button
                  type="button"
                  className="primary-career-button"
                  onClick={openJobs}
                >
                  Explore Jobs
                </button>

              </div>


              <div className="career-feature-card">

                <div className="feature-icon">
                  🎓
                </div>

                <h3>
                  Build Your Skills
                </h3>

                <p>
                  Strengthen your technical and
                  professional skills and prepare yourself
                  for new opportunities.
                </p>

                <button
                  type="button"
                  className="primary-career-button"
                  onClick={() => setActiveSection("skills")}
                >
                  Learn Skills
                </button>

              </div>


              <div className="career-feature-card">

                <div className="feature-icon">
                  🤝
                </div>

                <h3>
                  Get Guidance
                </h3>

                <p>
                  Connect with experienced professionals
                  and get guidance for your career journey.
                </p>

                <button
                  type="button"
                  className="primary-career-button"
                  onClick={() => setActiveSection("mentorship")}
                >
                  Find a Mentor
                </button>

              </div>

            </div>

          )}


          {/* JOBS */}

          {activeSection === "jobs" && (

            <div className="career-section-content">

              {jobsLoading && (
                <div className="career-placeholder">
                  <div className="large-placeholder-icon">
                    🔎
                  </div>

                  <h3>
                    Finding opportunities...
                  </h3>

                  <p>
                    Loading jobs from Sakhi.
                  </p>
                </div>
              )}


              {!jobsLoading && jobsError && (
                <div className="career-placeholder">

                  <div className="large-placeholder-icon">
                    ⚠️
                  </div>

                  <h3>
                    Unable to load jobs
                  </h3>

                  <p>
                    {jobsError}
                  </p>

                  <button
                    type="button"
                    className="primary-career-button"
                    onClick={loadJobs}
                  >
                    Try Again
                  </button>

                </div>
              )}


              {!jobsLoading &&
                !jobsError &&
                jobs.length === 0 && (

                  <div className="career-placeholder">

                    <div className="large-placeholder-icon">
                      🔎
                    </div>

                    <h3>
                      No jobs available yet
                    </h3>

                    <p>
                      New opportunities will appear here
                      when they become available.
                    </p>

                  </div>
                )}


              {!jobsLoading &&
                !jobsError &&
                jobs.length > 0 && (

                  <div className="jobs-list">

                    {jobs.map((job) => (

                      <article
                        className="job-card"
                        key={job.id}
                      >

                        <div className="job-card-header">

                          <div>
                            <span className="job-category">
                              {job.category}
                            </span>

                            <h3>
                              {job.title}
                            </h3>

                            <p className="job-company">
                              {job.company}
                            </p>
                          </div>

                          <span className="job-type">
                            {job.jobType}
                          </span>

                        </div>


                        <p className="job-description">
                          {job.description}
                        </p>


                        <div className="job-details">

                          <span>
                            📍 {job.location}
                          </span>

                          {job.salary && (
                            <span>
                              💰 {job.salary}
                            </span>
                          )}

                        </div>


                        {job.skills && (
                          <div className="job-skills">

                            {job.skills
                              .split(",")
                              .map((skill) => (
                                <span key={skill.trim()}>
                                  {skill.trim()}
                                </span>
                              ))}

                          </div>
                        )}


                        <div className="job-actions">

                          {job.applyUrl ? (
                            <a
                              href={job.applyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="primary-career-button"
                            >
                              Apply Now
                            </a>
                          ) : (
                            <button
                              type="button"
                              className="primary-career-button"
                              disabled
                            >
                              Application Unavailable
                            </button>
                          )}

                        </div>

                      </article>

                    ))}

                  </div>
                )}

            </div>

          )}


          {/* FREELANCING */}

          {activeSection === "freelancing" && (

            <div className="career-section-content">

              {freelanceLoading && (
                <div className="career-placeholder">

                  <div className="large-placeholder-icon">
                    💻
                  </div>

                  <h3>
                    Finding freelance opportunities...
                  </h3>

                  <p>
                    Loading freelance opportunities from Sakhi.
                  </p>

                </div>
              )}


              {!freelanceLoading && freelanceError && (
                <div className="career-placeholder">

                  <div className="large-placeholder-icon">
                    ⚠️
                  </div>

                  <h3>
                    Unable to load freelance opportunities
                  </h3>

                  <p>
                    {freelanceError}
                  </p>

                  <button
                    type="button"
                    className="primary-career-button"
                    onClick={loadFreelanceOpportunities}
                  >
                    Try Again
                  </button>

                </div>
              )}


              {!freelanceLoading &&
                !freelanceError &&
                freelanceOpportunities.length === 0 && (

                  <div className="career-placeholder">

                    <div className="large-placeholder-icon">
                      💻
                    </div>

                    <h3>
                      No freelance opportunities available yet
                    </h3>

                    <p>
                      New freelance opportunities will appear
                      here when they become available.
                    </p>

                  </div>
                )}


              {!freelanceLoading &&
                !freelanceError &&
                freelanceOpportunities.length > 0 && (

                  <div className="jobs-list">

                    {freelanceOpportunities.map((opportunity) => (

                      <article
                        className="job-card"
                        key={opportunity.id}
                      >

                        <div className="job-card-header">

                          <div>

                            <span className="job-category">
                              {opportunity.category}
                            </span>

                            <h3>
                              {opportunity.title}
                            </h3>

                            <p className="job-company">
                              {opportunity.client}
                            </p>

                          </div>

                          <span className="job-type">
                            {opportunity.workType}
                          </span>

                        </div>


                        <p className="job-description">
                          {opportunity.description}
                        </p>


                        <div className="job-details">

                          <span>
                            📍 {opportunity.location}
                          </span>

                          {opportunity.budget && (
                            <span>
                              💰 {opportunity.budget}
                            </span>
                          )}

                        </div>


                        {opportunity.skills && (
                          <div className="job-skills">

                            {opportunity.skills
                              .split(",")
                              .map((skill) => (
                                <span key={skill.trim()}>
                                  {skill.trim()}
                                </span>
                              ))}

                          </div>
                        )}


                        <div className="job-actions">

                          {opportunity.applyUrl ? (
                            <a
                              href={opportunity.applyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="primary-career-button"
                            >
                              Apply Now
                            </a>
                          ) : (
                            <button
                              type="button"
                              className="primary-career-button"
                              disabled
                            >
                              Application Unavailable
                            </button>
                          )}

                        </div>

                      </article>

                    ))}

                  </div>
                )}

            </div>

          )}


          {/* SKILLS */}

          {/* SKILLS & LEARNING */}

{activeSection === "skills" && (
  <div className="skills-learning-section">

    <div className="skills-intro">
      <div>
        <span className="skills-label">
          LEARN & GROW
        </span>

        <h3>
          Build skills for your future.
        </h3>

        <p>
          Explore practical learning resources, develop
          in-demand skills and prepare yourself for
          better career opportunities.
        </p>
      </div>

      <div className="skills-intro-icon">
        🎓
      </div>
    </div>


    {/* SKILL CATEGORIES */}

    <div className="skills-category-grid">

      <button
        type="button"
        className="skill-category-card"
      >
        <span>💻</span>
        <strong>Technology</strong>
        <small>Web development & programming</small>
      </button>

      <button
        type="button"
        className="skill-category-card"
      >
        <span>🤖</span>
        <strong>AI & Data</strong>
        <small>AI, ML, Python & analytics</small>
      </button>

      <button
        type="button"
        className="skill-category-card"
      >
        <span>🎨</span>
        <strong>Design</strong>
        <small>UI/UX, graphics & creativity</small>
      </button>

      <button
        type="button"
        className="skill-category-card"
      >
        <span>📈</span>
        <strong>Business</strong>
        <small>Marketing, finance & management</small>
      </button>

    </div>


    {/* RECOMMENDED LEARNING */}

    <div className="learning-header">

      <div>
        <h3>Recommended Learning</h3>
        <p>
          Resources to help you strengthen your skills.
        </p>
      </div>

    </div>


    <div className="learning-card-grid">

      <div className="learning-card">

        <div className="learning-card-icon">
          💻
        </div>

        <div className="learning-card-content">

          <span className="learning-category">
            TECHNOLOGY
          </span>

          <h4>
            Full-Stack Web Development
          </h4>

          <p>
            Learn frontend, backend, APIs and databases
            to build complete web applications.
          </p>

          <div className="learning-meta">
            <span>⏱ 8 weeks</span>
            <span>📊 Beginner</span>
          </div>

          <button
            type="button"
            className="primary-career-button"
          >
            Start Learning
          </button>

        </div>

      </div>


      <div className="learning-card">

        <div className="learning-card-icon">
          🤖
        </div>

        <div className="learning-card-content">

          <span className="learning-category">
            AI & DATA
          </span>

          <h4>
            Python & Machine Learning
          </h4>

          <p>
            Build your foundation in Python, data analysis
            and machine learning concepts.
          </p>

          <div className="learning-meta">
            <span>⏱ 10 weeks</span>
            <span>📊 Intermediate</span>
          </div>

          <button
            type="button"
            className="primary-career-button"
          >
            Start Learning
          </button>

        </div>

      </div>


      <div className="learning-card">

        <div className="learning-card-icon">
          🎨
        </div>

        <div className="learning-card-content">

          <span className="learning-category">
            DESIGN
          </span>

          <h4>
            UI/UX Design Fundamentals
          </h4>

          <p>
            Learn design principles, user research,
            wireframing and prototyping.
          </p>

          <div className="learning-meta">
            <span>⏱ 6 weeks</span>
            <span>📊 Beginner</span>
          </div>

          <button
            type="button"
            className="primary-career-button"
          >
            Start Learning
          </button>

        </div>

      </div>

    </div>


    {/* CAREER TIP */}

    <div className="learning-tip">

      <div className="learning-tip-icon">
        💡
      </div>

      <div>
        <strong>
          Career Tip
        </strong>

        <p>
          Focus on one skill at a time and build practical
          projects to demonstrate what you have learned.
        </p>
      </div>

    </div>

  </div>
)}

          {/* MENTORSHIP */}

         {activeSection === "mentorship" && (
  <div className="career-section-content">

    {mentorsLoading && (
      <div className="career-placeholder">
        <div className="large-placeholder-icon">🤝</div>
        <h3>Finding your mentors...</h3>
        <p>
          Loading experienced professionals who can
          guide your career journey.
        </p>
      </div>
    )}

    {mentorsError && !mentorsLoading && (
      <div className="career-placeholder">
        <div className="large-placeholder-icon">⚠️</div>
        <h3>Unable to load mentors</h3>
        <p>{mentorsError}</p>

        <button
          type="button"
          className="primary-career-button"
          onClick={loadMentors}
        >
          Try Again
        </button>
      </div>
    )}

    {!mentorsLoading &&
      !mentorsError &&
      mentors.length === 0 && (
        <div className="career-placeholder">
          <div className="large-placeholder-icon">🤝</div>
          <h3>No mentors available</h3>
          <p>
            Mentors will appear here when they become available.
          </p>
        </div>
      )}

    {!mentorsLoading &&
      !mentorsError &&
      mentors.length > 0 && (
        <div className="mentor-grid">

          {mentors.map((mentor) => (
            <div
              className="mentor-card"
              key={mentor.id}
            >
              <div className="mentor-card-top">
                <div className="mentor-avatar">
                  {mentor.name.charAt(0)}
                </div>

                <div>
                  <h3>{mentor.name}</h3>
                  <p>{mentor.expertise}</p>
                </div>
              </div>

              <p className="mentor-bio">
                {mentor.bio}
              </p>

              <div className="mentor-details">
                <span>
                  💼 {mentor.experience} years experience
                </span>

                <span>
                  ⭐ {mentor.rating}
                </span>

                <span>
                  🏢 {mentor.industry}
                </span>
              </div>

              <div className="mentor-skills">
                {mentor.skills &&
                  mentor.skills
                    .split(",")
                    .map((skill) => (
                      <span key={skill.trim()}>
                        {skill.trim()}
                      </span>
                    ))}
              </div>

              <div className="mentor-card-footer">
                <span>
                  🕒 {mentor.availability}
                </span>

                <button
                  type="button"
                  className="primary-career-button"
                >
                  View Profile
                </button>
              </div>
            </div>
          ))}

        </div>
      )}

  </div>
)}

          </div>
      </section>

    </div>
  );
}

export default CareerDashboard;

