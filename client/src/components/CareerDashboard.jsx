import { useCallback, useEffect, useState } from "react";
import { api } from "../api/client";
import "./CareerDashboard.css";

const LEARNING_TRACKS = [
  {
    id: "fullstack",
    icon: "💻",
    category: "Technology",
    title: "Full-Stack Web Development",
    description:
      "Learn frontend, backend, REST APIs, and PostgreSQL databases to build production web applications.",
    duration: "8 weeks",
    level: "Beginner",
  },
  {
    id: "python-ml",
    icon: "🤖",
    category: "AI & Data",
    title: "Python & Machine Learning",
    description:
      "Build your foundation in Python, exploratory data analysis, SQL, and practical machine learning models.",
    duration: "10 weeks",
    level: "Intermediate",
  },
  {
    id: "uiux",
    icon: "🎨",
    category: "Design",
    title: "UI/UX Design Fundamentals",
    description:
      "Master design principles, user research, wireframing, Figma components, and interactive prototyping.",
    duration: "6 weeks",
    level: "Beginner",
  },
  {
    id: "digital-marketing",
    icon: "📈",
    category: "Business",
    title: "Digital Marketing & Growth",
    description:
      "Learn SEO, social media storytelling, content calendars, and campaign analytics for real brands.",
    duration: "5 weeks",
    level: "Beginner",
  },
];

const COMPLETED_TRACKS_KEY = "sakhi_learning_tracks";

function loadSavedTracks() {
  try {
    const raw = localStorage.getItem(COMPLETED_TRACKS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function CareerDashboard({ notify }) {
  const [activeSection, setActiveSection] = useState("overview");

  // Jobs state
  const [jobs, setJobs] = useState([]);
  const [jobsMeta, setJobsMeta] = useState(null);
  const [jobFacets, setJobFacets] = useState({ categories: [], jobTypes: [] });
  const [jobsLoading, setJobsLoading] = useState(false);
  const [jobsError, setJobsError] = useState("");
  const [jobFilters, setJobFilters] = useState({
    search: "",
    category: "all",
    jobType: "all",
    page: 1,
  });

  // Freelancing state
  const [freelance, setFreelance] = useState([]);
  const [freelanceMeta, setFreelanceMeta] = useState(null);
  const [freelanceFacets, setFreelanceFacets] = useState({ categories: [], workTypes: [] });
  const [freelanceLoading, setFreelanceLoading] = useState(false);
  const [freelanceError, setFreelanceError] = useState("");
  const [freelanceFilters, setFreelanceFilters] = useState({
    search: "",
    category: "all",
    workType: "all",
    page: 1,
  });

  // Mentors & mentorship requests state
  const [mentors, setMentors] = useState([]);
  const [mentorFacets, setMentorFacets] = useState({ industries: [], availabilities: [] });
  const [mentorsLoading, setMentorsLoading] = useState(false);
  const [mentorsError, setMentorsError] = useState("");
  const [mentorFilters, setMentorFilters] = useState({
    search: "",
    industry: "all",
    availability: "all",
  });
  const [mentorTab, setMentorTab] = useState("directory");
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [requestMessage, setRequestMessage] = useState("");
  const [requestSubmitting, setRequestSubmitting] = useState(false);
  const [myRequests, setMyRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(false);
  const [schedulingRequest, setSchedulingRequest] = useState(null);
  const [sessionForm, setSessionForm] = useState({
    scheduledAt: "",
    duration: 45,
    meetingUrl: "",
  });
  const [sessionSubmitting, setSessionSubmitting] = useState(false);

  // Skills state
  const [skillCategory, setSkillCategory] = useState("all");
  const [enrolledTracks, setEnrolledTracks] = useState(loadSavedTracks);

  const sections = {
    overview: {
      title: "Build your future with Sakhi.",
      description:
        "Search jobs and freelance gigs, track your skill learning, connect with mentors, and schedule 1-on-1 guidance sessions.",
    },
    jobs: {
      title: "Find Jobs",
      description:
        "Search internships, hybrid roles, and full-time opportunities with live backend filters.",
    },
    freelancing: {
      title: "Freelancing",
      description:
        "Discover flexible remote projects and turn your skills into independent income.",
    },
    skills: {
      title: "Skills & Learning",
      description:
        "Explore curated tracks and bookmark your learning progress right inside Sakhi.",
    },
    mentorship: {
      title: "Mentorship",
      description:
        "Browse mentors, send personalized mentorship requests, and schedule coaching sessions.",
    },
  };

  const currentSection = sections[activeSection];

  const loadJobs = useCallback(async () => {
    try {
      setJobsLoading(true);
      setJobsError("");
      const data = await api.getJobs({ ...jobFilters, limit: 6 });
      setJobs(data.jobs || []);
      setJobsMeta(data.meta || null);
      if (data.facets) setJobFacets(data.facets);
    } catch (error) {
      setJobsError(error.message || "Unable to load jobs.");
    } finally {
      setJobsLoading(false);
    }
  }, [jobFilters]);

  const loadFreelance = useCallback(async () => {
    try {
      setFreelanceLoading(true);
      setFreelanceError("");
      const data = await api.getFreelance({ ...freelanceFilters, limit: 6 });
      setFreelance(data.opportunities || []);
      setFreelanceMeta(data.meta || null);
      if (data.facets) setFreelanceFacets(data.facets);
    } catch (error) {
      setFreelanceError(error.message || "Unable to load freelance opportunities.");
    } finally {
      setFreelanceLoading(false);
    }
  }, [freelanceFilters]);

  const loadMentors = useCallback(async () => {
    try {
      setMentorsLoading(true);
      setMentorsError("");
      const data = await api.getMentors(mentorFilters);
      setMentors(data.mentors || []);
      if (data.facets) setMentorFacets(data.facets);
    } catch (error) {
      setMentorsError(error.message || "Unable to load mentors.");
    } finally {
      setMentorsLoading(false);
    }
  }, [mentorFilters]);

  const loadMyRequests = useCallback(async () => {
    try {
      setRequestsLoading(true);
      const data = await api.getMyMentorshipRequests();
      setMyRequests(data.requests || []);
    } catch (error) {
      notify?.(error.message || "Unable to load mentorship requests.", "error");
    } finally {
      setRequestsLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    if (activeSection === "jobs") {
      const timer = setTimeout(loadJobs, 200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [activeSection, loadJobs]);

  useEffect(() => {
    if (activeSection === "freelancing") {
      const timer = setTimeout(loadFreelance, 200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [activeSection, loadFreelance]);

  useEffect(() => {
    if (activeSection === "mentorship") {
      if (mentorTab === "directory") {
        const timer = setTimeout(loadMentors, 200);
        return () => clearTimeout(timer);
      }
      const timer = setTimeout(loadMyRequests, 0);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [activeSection, mentorTab, loadMentors, loadMyRequests]);

  async function handleSendMentorshipRequest(event) {
    event.preventDefault();
    if (!selectedMentor) return;

    try {
      setRequestSubmitting(true);
      await api.requestMentorship(selectedMentor.id, requestMessage.trim());
      notify?.(`Mentorship request sent to ${selectedMentor.name}!`, "success");
      setSelectedMentor(null);
      setRequestMessage("");
      setMentorTab("requests");
      await loadMyRequests();
    } catch (error) {
      notify?.(error.message || "Unable to send mentorship request.", "error");
    } finally {
      setRequestSubmitting(false);
    }
  }

  async function handleCancelRequest(requestId) {
    try {
      await api.updateMentorshipRequestStatus(requestId, "CANCELLED");
      notify?.("Mentorship request cancelled.", "success");
      await loadMyRequests();
    } catch (error) {
      notify?.(error.message || "Unable to cancel request.", "error");
    }
  }

  async function handleScheduleSession(event) {
    event.preventDefault();
    if (!schedulingRequest) return;

    try {
      setSessionSubmitting(true);
      await api.scheduleMentorshipSession(schedulingRequest.id, {
        scheduledAt: new Date(sessionForm.scheduledAt).toISOString(),
        duration: Number(sessionForm.duration) || 45,
        meetingUrl: sessionForm.meetingUrl.trim() || null,
      });
      notify?.("Mentorship session scheduled successfully!", "success");
      setSchedulingRequest(null);
      setSessionForm({ scheduledAt: "", duration: 45, meetingUrl: "" });
      await loadMyRequests();
    } catch (error) {
      notify?.(error.message || "Unable to schedule session.", "error");
    } finally {
      setSessionSubmitting(false);
    }
  }

  async function handleSessionStatus(sessionId, status) {
    try {
      await api.updateSessionStatus(sessionId, status);
      notify?.(`Session marked as ${status.toLowerCase()}.`, "success");
      await loadMyRequests();
    } catch (error) {
      notify?.(error.message || "Unable to update session.", "error");
    }
  }

  function toggleTrackEnrollment(trackId) {
    setEnrolledTracks((previous) => {
      const next = previous.includes(trackId)
        ? previous.filter((id) => id !== trackId)
        : [...previous, trackId];
      localStorage.setItem(COMPLETED_TRACKS_KEY, JSON.stringify(next));
      return next;
    });
    notify?.("Learning plan updated!", "success");
  }

  const visibleTracks =
    skillCategory === "all"
      ? LEARNING_TRACKS
      : LEARNING_TRACKS.filter((track) => track.category === skillCategory);

  return (
    <div className="career-dashboard">
      {/* HEADER */}
      <section className="career-header">
        <div>
          <span className="career-eyebrow">CAREER &amp; OPPORTUNITIES</span>
          <h1>Build your future with Sakhi.</h1>
          <p>
            Search live opportunities, connect with verified mentors, and
            accelerate your career growth.
          </p>
        </div>
        <div className="career-header-icon">💼</div>
      </section>

      {/* QUICK NAVIGATION */}
      <section className="career-quick-nav">
        <button
          type="button"
          className={activeSection === "jobs" ? "career-quick-card active" : "career-quick-card"}
          onClick={() => setActiveSection("jobs")}
        >
          <span className="quick-icon">🔎</span>
          <div>
            <strong>Find Jobs</strong>
            <small>Search &amp; filter roles</small>
          </div>
        </button>

        <button
          type="button"
          className={activeSection === "freelancing" ? "career-quick-card active" : "career-quick-card"}
          onClick={() => setActiveSection("freelancing")}
        >
          <span className="quick-icon">💻</span>
          <div>
            <strong>Freelancing</strong>
            <small>Flexible remote gigs</small>
          </div>
        </button>

        <button
          type="button"
          className={activeSection === "mentorship" ? "career-quick-card active" : "career-quick-card"}
          onClick={() => setActiveSection("mentorship")}
        >
          <span className="quick-icon">🤝</span>
          <div>
            <strong>Mentorship</strong>
            <small>1-on-1 guidance</small>
          </div>
        </button>
      </section>

      {/* MAIN CAREER AREA */}
      <section className="career-main">
        <aside className="career-sidebar">
          <div className="sidebar-title">Career Hub</div>

          {[
            { id: "overview", label: "🏠 Overview" },
            { id: "jobs", label: "🔎 Find Jobs" },
            { id: "freelancing", label: "💻 Freelancing" },
            { id: "skills", label: "🎓 Skills & Learning" },
            { id: "mentorship", label: "🤝 Mentorship" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={activeSection === item.id ? "sidebar-button active" : "sidebar-button"}
              onClick={() => setActiveSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </aside>

        <div className="career-content">
          <div className="career-content-header">
            <div>
              <span className="career-eyebrow">
                {activeSection === "overview"
                  ? "YOUR CAREER SPACE"
                  : currentSection.title.toUpperCase()}
              </span>
              <h2>{currentSection.title}</h2>
              <p>{currentSection.description}</p>
            </div>
          </div>

          {/* OVERVIEW */}
          {activeSection === "overview" && (
            <div className="career-overview">
              <div className="career-feature-card">
                <div className="feature-icon">🔎</div>
                <h3>Discover Opportunities</h3>
                <p>
                  Search internships, hybrid roles, and full-time jobs filtered
                  by skill, category, and job type.
                </p>
                <button
                  type="button"
                  className="primary-career-button"
                  onClick={() => setActiveSection("jobs")}
                >
                  Explore Jobs
                </button>
              </div>

              <div className="career-feature-card">
                <div className="feature-icon">🎓</div>
                <h3>Build Your Skills</h3>
                <p>
                  Follow focused learning tracks across technology, AI, design,
                  and digital marketing.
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
                <div className="feature-icon">🤝</div>
                <h3>Get Guidance</h3>
                <p>
                  Send mentorship requests and schedule live coaching sessions
                  with experienced women leaders.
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
              <div className="career-filter-bar">
                <input
                  type="search"
                  placeholder="Search role, company, skill, or city..."
                  value={jobFilters.search}
                  onChange={(e) =>
                    setJobFilters((prev) => ({ ...prev, search: e.target.value, page: 1 }))
                  }
                />
                <select
                  value={jobFilters.category}
                  onChange={(e) =>
                    setJobFilters((prev) => ({ ...prev, category: e.target.value, page: 1 }))
                  }
                >
                  <option value="all">All categories</option>
                  {jobFacets.categories.map((cat) => (
                    <option value={cat} key={cat}>{cat}</option>
                  ))}
                </select>
                <select
                  value={jobFilters.jobType}
                  onChange={(e) =>
                    setJobFilters((prev) => ({ ...prev, jobType: e.target.value, page: 1 }))
                  }
                >
                  <option value="all">All job types</option>
                  {jobFacets.jobTypes.map((type) => (
                    <option value={type} key={type}>{type}</option>
                  ))}
                </select>
              </div>

              {jobsLoading ? (
                <div className="career-placeholder">
                  <div className="large-placeholder-icon">🔎</div>
                  <h3>Finding opportunities...</h3>
                  <p>Searching jobs from Sakhi API.</p>
                </div>
              ) : jobsError ? (
                <div className="career-placeholder">
                  <div className="large-placeholder-icon">⚠️</div>
                  <h3>Unable to load jobs</h3>
                  <p>{jobsError}</p>
                  <button type="button" className="primary-career-button" onClick={loadJobs}>
                    Try Again
                  </button>
                </div>
              ) : jobs.length === 0 ? (
                <div className="career-placeholder">
                  <div className="large-placeholder-icon">🔎</div>
                  <h3>No matching jobs found</h3>
                  <p>Try clearing your search or choosing another filter.</p>
                </div>
              ) : (
                <>
                  <div className="jobs-list">
                    {jobs.map((job) => (
                      <article className="job-card" key={job.id}>
                        <div className="job-card-header">
                          <div>
                            <span className="job-category">{job.category}</span>
                            <h3>{job.title}</h3>
                            <p className="job-company">{job.company}</p>
                          </div>
                          <span className="job-type">{job.jobType}</span>
                        </div>
                        <p className="job-description">{job.description}</p>
                        <div className="job-details">
                          <span>📍 {job.location}</span>
                          {job.salary && <span>💰 {job.salary}</span>}
                        </div>
                        {job.skills && (
                          <div className="job-skills">
                            {job.skills.split(",").map((skill) => (
                              <span key={skill.trim()}>{skill.trim()}</span>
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
                              Apply Now →
                            </a>
                          ) : (
                            <button type="button" className="primary-career-button" disabled>
                              Application Unavailable
                            </button>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>

                  {jobsMeta && jobsMeta.totalPages > 1 && (
                    <div className="career-pagination">
                      <button
                        type="button"
                        disabled={!jobsMeta.hasPrev}
                        onClick={() => setJobFilters((p) => ({ ...p, page: p.page - 1 }))}
                      >
                        ← Previous
                      </button>
                      <span>
                        Page {jobsMeta.page} of {jobsMeta.totalPages} ({jobsMeta.total} roles)
                      </span>
                      <button
                        type="button"
                        disabled={!jobsMeta.hasNext}
                        onClick={() => setJobFilters((p) => ({ ...p, page: p.page + 1 }))}
                      >
                        Next →
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* FREELANCING */}
          {activeSection === "freelancing" && (
            <div className="career-section-content">
              <div className="career-filter-bar">
                <input
                  type="search"
                  placeholder="Search freelance gigs, clients, or skills..."
                  value={freelanceFilters.search}
                  onChange={(e) =>
                    setFreelanceFilters((prev) => ({
                      ...prev,
                      search: e.target.value,
                      page: 1,
                    }))
                  }
                />
                <select
                  value={freelanceFilters.category}
                  onChange={(e) =>
                    setFreelanceFilters((prev) => ({
                      ...prev,
                      category: e.target.value,
                      page: 1,
                    }))
                  }
                >
                  <option value="all">All categories</option>
                  {freelanceFacets.categories.map((cat) => (
                    <option value={cat} key={cat}>{cat}</option>
                  ))}
                </select>
                <select
                  value={freelanceFilters.workType}
                  onChange={(e) =>
                    setFreelanceFilters((prev) => ({
                      ...prev,
                      workType: e.target.value,
                      page: 1,
                    }))
                  }
                >
                  <option value="all">All work types</option>
                  {freelanceFacets.workTypes.map((type) => (
                    <option value={type} key={type}>{type}</option>
                  ))}
                </select>
              </div>

              {freelanceLoading ? (
                <div className="career-placeholder">
                  <div className="large-placeholder-icon">💻</div>
                  <h3>Finding freelance opportunities...</h3>
                </div>
              ) : freelanceError ? (
                <div className="career-placeholder">
                  <div className="large-placeholder-icon">⚠️</div>
                  <h3>Unable to load freelance opportunities</h3>
                  <p>{freelanceError}</p>
                  <button
                    type="button"
                    className="primary-career-button"
                    onClick={loadFreelance}
                  >
                    Try Again
                  </button>
                </div>
              ) : freelance.length === 0 ? (
                <div className="career-placeholder">
                  <div className="large-placeholder-icon">💻</div>
                  <h3>No matching gigs found</h3>
                  <p>Try adjusting your search or filters.</p>
                </div>
              ) : (
                <>
                  <div className="jobs-list">
                    {freelance.map((opportunity) => (
                      <article className="job-card" key={opportunity.id}>
                        <div className="job-card-header">
                          <div>
                            <span className="job-category">{opportunity.category}</span>
                            <h3>{opportunity.title}</h3>
                            <p className="job-company">{opportunity.client}</p>
                          </div>
                          <span className="job-type">{opportunity.workType}</span>
                        </div>
                        <p className="job-description">{opportunity.description}</p>
                        <div className="job-details">
                          <span>📍 {opportunity.location}</span>
                          {opportunity.budget && <span>💰 {opportunity.budget}</span>}
                        </div>
                        {opportunity.skills && (
                          <div className="job-skills">
                            {opportunity.skills.split(",").map((skill) => (
                              <span key={skill.trim()}>{skill.trim()}</span>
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
                              Apply Now →
                            </a>
                          ) : (
                            <button type="button" className="primary-career-button" disabled>
                              Application Unavailable
                            </button>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>

                  {freelanceMeta && freelanceMeta.totalPages > 1 && (
                    <div className="career-pagination">
                      <button
                        type="button"
                        disabled={!freelanceMeta.hasPrev}
                        onClick={() =>
                          setFreelanceFilters((p) => ({ ...p, page: p.page - 1 }))
                        }
                      >
                        ← Previous
                      </button>
                      <span>
                        Page {freelanceMeta.page} of {freelanceMeta.totalPages}
                      </span>
                      <button
                        type="button"
                        disabled={!freelanceMeta.hasNext}
                        onClick={() =>
                          setFreelanceFilters((p) => ({ ...p, page: p.page + 1 }))
                        }
                      >
                        Next →
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* SKILLS & LEARNING */}
          {activeSection === "skills" && (
            <div className="skills-learning-section">
              <div className="skills-intro">
                <div>
                  <span className="skills-label">LEARN &amp; GROW</span>
                  <h3>Build skills for your future.</h3>
                  <p>
                    {enrolledTracks.length} of {LEARNING_TRACKS.length} learning
                    track(s) saved in your plan.
                  </p>
                </div>
                <div className="skills-intro-icon">🎓</div>
              </div>

              <div className="skills-category-grid">
                {[
                  { id: "all", icon: "✨", title: "All Tracks", sub: "View every track" },
                  { id: "Technology", icon: "💻", title: "Technology", sub: "Web dev & APIs" },
                  { id: "AI & Data", icon: "🤖", title: "AI & Data", sub: "Python & analytics" },
                  { id: "Design", icon: "🎨", title: "Design", sub: "UI/UX & Figma" },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`skill-category-card ${skillCategory === cat.id ? "active" : ""}`}
                    onClick={() => setSkillCategory(cat.id)}
                  >
                    <span>{cat.icon}</span>
                    <strong>{cat.title}</strong>
                    <small>{cat.sub}</small>
                  </button>
                ))}
              </div>

              <div className="learning-card-grid">
                {visibleTracks.map((track) => {
                  const saved = enrolledTracks.includes(track.id);
                  return (
                    <div className="learning-card" key={track.id}>
                      <div className="learning-card-icon">{track.icon}</div>
                      <div className="learning-card-content">
                        <span className="learning-category">
                          {track.category.toUpperCase()}
                        </span>
                        <h4>{track.title}</h4>
                        <p>{track.description}</p>
                        <div className="learning-meta">
                          <span>⏱ {track.duration}</span>
                          <span>📊 {track.level}</span>
                        </div>
                        <button
                          type="button"
                          className={saved ? "secondary-career-button" : "primary-career-button"}
                          onClick={() => toggleTrackEnrollment(track.id)}
                        >
                          {saved ? "✓ Saved in Plan" : "Start Learning"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* MENTORSHIP */}
          {activeSection === "mentorship" && (
            <div className="career-section-content">
              <div className="mentor-tabs">
                <button
                  type="button"
                  className={mentorTab === "directory" ? "mentor-tab active" : "mentor-tab"}
                  onClick={() => setMentorTab("directory")}
                >
                  Browse Mentors
                </button>
                <button
                  type="button"
                  className={mentorTab === "requests" ? "mentor-tab active" : "mentor-tab"}
                  onClick={() => setMentorTab("requests")}
                >
                  My Requests &amp; Sessions ({myRequests.length})
                </button>
              </div>

              {mentorTab === "directory" && (
                <>
                  <div className="career-filter-bar">
                    <input
                      type="search"
                      placeholder="Search mentor name, expertise, or skills..."
                      value={mentorFilters.search}
                      onChange={(e) =>
                        setMentorFilters((prev) => ({ ...prev, search: e.target.value }))
                      }
                    />
                    <select
                      value={mentorFilters.industry}
                      onChange={(e) =>
                        setMentorFilters((prev) => ({ ...prev, industry: e.target.value }))
                      }
                    >
                      <option value="all">All industries</option>
                      {mentorFacets.industries.map((ind) => (
                        <option value={ind} key={ind}>{ind}</option>
                      ))}
                    </select>
                    <select
                      value={mentorFilters.availability}
                      onChange={(e) =>
                        setMentorFilters((prev) => ({
                          ...prev,
                          availability: e.target.value,
                        }))
                      }
                    >
                      <option value="all">Any availability</option>
                      {mentorFacets.availabilities.map((av) => (
                        <option value={av} key={av}>{av}</option>
                      ))}
                    </select>
                  </div>

                  {mentorsLoading ? (
                    <div className="career-placeholder">
                      <div className="large-placeholder-icon">🤝</div>
                      <h3>Finding your mentors...</h3>
                    </div>
                  ) : mentorsError ? (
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
                  ) : mentors.length === 0 ? (
                    <div className="career-placeholder">
                      <div className="large-placeholder-icon">🤝</div>
                      <h3>No mentors match your filter</h3>
                    </div>
                  ) : (
                    <div className="mentor-grid">
                      {mentors.map((mentor) => (
                        <div className="mentor-card" key={mentor.id}>
                          <div className="mentor-card-top">
                            <div className="mentor-avatar">{mentor.name.charAt(0)}</div>
                            <div>
                              <h3>{mentor.name}</h3>
                              <p>{mentor.expertise}</p>
                            </div>
                          </div>
                          <p className="mentor-bio">{mentor.bio}</p>
                          <div className="mentor-details">
                            <span>💼 {mentor.experience} yrs</span>
                            <span>⭐ {mentor.rating}</span>
                            <span>🏢 {mentor.industry}</span>
                          </div>
                          <div className="mentor-skills">
                            {mentor.skills &&
                              mentor.skills.split(",").map((skill) => (
                                <span key={skill.trim()}>{skill.trim()}</span>
                              ))}
                          </div>
                          <div className="mentor-card-footer">
                            <span>🕒 {mentor.availability}</span>
                            <button
                              type="button"
                              className="primary-career-button"
                              onClick={() => {
                                setSelectedMentor(mentor);
                                setRequestMessage("");
                              }}
                            >
                              Request Mentorship
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {mentorTab === "requests" && (
                <div className="mentorship-requests-panel">
                  {requestsLoading ? (
                    <p className="career-muted">Loading your mentorship requests...</p>
                  ) : myRequests.length === 0 ? (
                    <div className="career-placeholder">
                      <div className="large-placeholder-icon">💌</div>
                      <h3>No mentorship requests yet</h3>
                      <p>Browse mentors and send a message to start your journey.</p>
                      <button
                        type="button"
                        className="primary-career-button"
                        onClick={() => setMentorTab("directory")}
                      >
                        Browse Mentors
                      </button>
                    </div>
                  ) : (
                    <div className="jobs-list">
                      {myRequests.map((req) => (
                        <article className="job-card" key={req.id}>
                          <div className="job-card-header">
                            <div>
                              <span className="job-category">{req.mentor.industry}</span>
                              <h3>{req.mentor.name}</h3>
                              <p className="job-company">{req.mentor.expertise}</p>
                            </div>
                            <span className={`request-status-pill ${req.status.toLowerCase()}`}>
                              {req.status}
                            </span>
                          </div>
                          {req.message && <p className="job-description">“{req.message}”</p>}

                          {req.sessions?.length > 0 && (
                            <div className="request-sessions">
                              <strong>Scheduled Sessions</strong>
                              {req.sessions.map((session) => (
                                <div className="request-session-row" key={session.id}>
                                  <span>
                                    📅{" "}
                                    {new Date(session.scheduledAt).toLocaleString("en-IN", {
                                      day: "numeric",
                                      month: "short",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}{" "}
                                    · {session.duration}m ({session.status})
                                  </span>
                                  <div className="session-row-actions">
                                    {session.meetingUrl && (
                                      <a
                                        href={session.meetingUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                      >
                                        Join
                                      </a>
                                    )}
                                    {session.status === "SCHEDULED" && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSessionStatus(session.id, "COMPLETED")
                                        }
                                      >
                                        Mark Done
                                      </button>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="job-actions">
                            {req.status !== "CANCELLED" && req.status !== "DECLINED" && (
                              <>
                                <button
                                  type="button"
                                  className="primary-career-button"
                                  onClick={() => {
                                    setSchedulingRequest(req);
                                    setSessionForm({
                                      scheduledAt: "",
                                      duration: 45,
                                      meetingUrl: "",
                                    });
                                  }}
                                >
                                  📅 Schedule Session
                                </button>
                                <button
                                  type="button"
                                  className="secondary-career-button"
                                  onClick={() => handleCancelRequest(req.id)}
                                >
                                  Cancel Request
                                </button>
                              </>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* MENTOR PROFILE & REQUEST MODAL */}
      {selectedMentor && (
        <div className="sakhi-modal-overlay" role="dialog" aria-modal="true">
          <div className="sakhi-modal-card">
            <div className="sakhi-modal-header">
              <div>
                <h3>{selectedMentor.name}</h3>
                <p style={{ margin: "4px 0 0", color: "#667085", fontSize: "14px" }}>
                  {selectedMentor.expertise} · {selectedMentor.experience} yrs · ⭐{" "}
                  {selectedMentor.rating}
                </p>
              </div>
              <button
                type="button"
                className="sakhi-modal-close"
                onClick={() => setSelectedMentor(null)}
              >
                ×
              </button>
            </div>

            <p style={{ color: "#4b5563", fontSize: "14px", lineHeight: 1.6 }}>
              {selectedMentor.bio}
            </p>

            <form onSubmit={handleSendMentorshipRequest} className="mentor-modal-form">
              <label htmlFor="mentor-request-msg">
                Introduce yourself and share what you would like guidance on:
              </label>
              <textarea
                id="mentor-request-msg"
                rows={4}
                required
                minLength={10}
                maxLength={1000}
                placeholder="Hi! I am building my career in..."
                value={requestMessage}
                onChange={(e) => setRequestMessage(e.target.value)}
              />

              <div className="sakhi-modal-actions">
                <button
                  type="button"
                  className="sakhi-btn-secondary"
                  onClick={() => setSelectedMentor(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="sakhi-btn-primary"
                  disabled={requestSubmitting}
                >
                  {requestSubmitting ? "Sending..." : "Send Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SCHEDULE SESSION MODAL */}
      {schedulingRequest && (
        <div className="sakhi-modal-overlay" role="dialog" aria-modal="true">
          <div className="sakhi-modal-card">
            <div className="sakhi-modal-header">
              <div>
                <h3>Schedule Session</h3>
                <p style={{ margin: "4px 0 0", color: "#667085", fontSize: "14px" }}>
                  With {schedulingRequest.mentor.name}
                </p>
              </div>
              <button
                type="button"
                className="sakhi-modal-close"
                onClick={() => setSchedulingRequest(null)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleScheduleSession} className="mentor-modal-form">
              <label htmlFor="session-dt">Preferred Date &amp; Time</label>
              <input
                id="session-dt"
                type="datetime-local"
                required
                value={sessionForm.scheduledAt}
                onChange={(e) =>
                  setSessionForm((prev) => ({ ...prev, scheduledAt: e.target.value }))
                }
              />

              <label htmlFor="session-duration">Duration (minutes)</label>
              <select
                id="session-duration"
                value={sessionForm.duration}
                onChange={(e) =>
                  setSessionForm((prev) => ({ ...prev, duration: Number(e.target.value) }))
                }
              >
                <option value={30}>30 minutes</option>
                <option value={45}>45 minutes</option>
                <option value={60}>60 minutes</option>
              </select>

              <label htmlFor="session-url">Meeting Link (optional)</label>
              <input
                id="session-url"
                type="url"
                placeholder="https://meet.google.com/..."
                value={sessionForm.meetingUrl}
                onChange={(e) =>
                  setSessionForm((prev) => ({ ...prev, meetingUrl: e.target.value }))
                }
              />

              <div className="sakhi-modal-actions">
                <button
                  type="button"
                  className="sakhi-btn-secondary"
                  onClick={() => setSchedulingRequest(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="sakhi-btn-primary"
                  disabled={sessionSubmitting}
                >
                  {sessionSubmitting ? "Scheduling..." : "Confirm Session"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CareerDashboard;
