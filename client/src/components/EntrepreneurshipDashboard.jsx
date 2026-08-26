import { useState } from "react";
import "./EntrepreneurshipDashboard.css";

function EntrepreneurshipDashboard() {
  const [activeSection, setActiveSection] = useState("overview");
  const [selectedBusinessIdea, setSelectedBusinessIdea] = useState(null);
  const [dashboardStats, setDashboardStats] = useState({
  opportunities: 12,
  skillsCompleted: 4,
  savedResources: 6,
  applications: 3,
});

  const [startupStep, setStartupStep] = useState(1);
  const [fundingType, setFundingType] = useState(null);
  const [selectedEntrepreneur, setSelectedEntrepreneur] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
const [learningCategory, setLearningCategory] = useState("all");


const [ideaSearch, setIdeaSearch] = useState("");

const [ideaCategory, setIdeaCategory] = useState("all");

const [ideaInvestment, setIdeaInvestment] = useState("all");

const [ideaLocation, setIdeaLocation] = useState("all");

  const sections = {
    overview: {
      title: "Turn your ideas into opportunities.",
      description:
        "Explore business ideas, learn how to start a business, discover funding opportunities and connect with resources designed to support women entrepreneurs.",
    },

    ideas: {
      title: "Business Ideas",
      description:
        "Discover practical business ideas based on your skills, interests and available resources.",
    },

    startup: {
      title: "Start Your Business",
      description:
        "Learn the essential steps involved in turning your idea into a real business.",
    },

    funding: {
      title: "Funding & Loans",
      description:
        "Explore funding options, loans and financial resources that can help you grow your business.",
    },

    schemes: {
      title: "Government Schemes",
      description:
        "Discover government programs and support initiatives created to encourage entrepreneurship.",
    },

    entrepreneurs: {
      title: "Women Entrepreneurs",
      description:
        "Learn from inspiring women entrepreneurs and discover stories, experiences and practical advice.",
    },

    learning: {
      title: "Business Learning",
      description:
        "Build your entrepreneurial knowledge through practical courses, guides and resources.",
    },

    rural: {
      title: "Rural Accessibility",
      description:
        "Discover local opportunities, learning resources, financial support and essential services designed to make opportunities more accessible to women in rural communities.",
    },
  };

const businessIdeas = [
  {
    id: 1,
    icon: "🧵",
    category: "Home Business",
    title: "Handmade & Craft Business",
    description:
      "Turn creative skills such as handmade products, crafts or customized gifts into a business.",
    investment: "Low",
    location: "Both",
    skills: "Crafting, creativity, product design",
    customers: "Local customers, online buyers and gift shoppers",
    howToStart:
      "Start with a small collection of handmade products, calculate your material costs, create a simple brand and begin selling through local networks or online platforms.",
    growth:
      "Expand your product range, build an online presence and develop customized products for larger customer groups.",
  },

  {
    id: 2,
    icon: "💻",
    category: "Digital",
    title: "Digital Services",
    description:
      "Offer services such as web design, graphic design, social media management or content creation.",
    investment: "Low",
    location: "Both",
    skills: "Computer skills, communication, creativity",
    customers: "Small businesses, startups and individual clients",
    howToStart:
      "Choose one or two services, build a small portfolio and start approaching local businesses and online clients.",
    growth:
      "Build a strong portfolio, develop specialized skills and create a recurring client base.",
  },

  {
    id: 3,
    icon: "🍱",
    category: "Food",
    title: "Food & Home Catering",
    description:
      "Start a home-based food business, catering service or local food brand.",
    investment: "Medium",
    location: "Both",
    skills: "Cooking, food management, customer service",
    customers: "Families, offices, events and local communities",
    howToStart:
      "Begin with a small menu, calculate ingredient and packaging costs and test your products with local customers.",
    growth:
      "Introduce catering packages, improve branding and expand into larger orders.",
  },

  {
    id: 4,
    icon: "🌱",
    category: "Rural Opportunity",
    title: "Agriculture-Based Business",
    description:
      "Explore opportunities around farming, food processing, handicrafts and local products.",
    investment: "Medium",
    location: "Rural",
    skills: "Agriculture, local production, business management",
    customers: "Local communities, retailers and regional markets",
    howToStart:
      "Identify locally available resources or products, understand customer demand and start with a small production model.",
    growth:
      "Improve production, build local partnerships and connect with larger markets.",
  },

  {
    id: 5,
    icon: "📱",
    category: "Digital",
    title: "Social Media Management",
    description:
      "Help small businesses manage their social media presence and create engaging content.",
    investment: "Low",
    location: "Both",
    skills: "Social media, communication, content creation",
    customers: "Local shops, entrepreneurs and small businesses",
    howToStart:
      "Learn social media basics, create sample posts and offer services to a few local businesses.",
    growth:
      "Build a portfolio and move toward monthly social media management packages.",
  },

  {
    id: 6,
    icon: "🥫",
    category: "Rural Opportunity",
    title: "Local Food Processing",
    description:
      "Create packaged products such as pickles, spices, snacks or other locally produced foods.",
    investment: "Medium",
    location: "Rural",
    skills: "Food preparation, packaging, quality management",
    customers: "Local stores, households and regional markets",
    howToStart:
      "Choose a product with local demand, develop a consistent recipe and begin with small batches.",
    growth:
      "Improve packaging, establish a local brand and expand distribution.",
  },
];
const businessCourses = [
  {
    id: 1,
    icon: "📊",
    category: "Business Basics",
    title: "Business Fundamentals",
    description:
      "Learn the basics of starting and managing a small business.",
    topics: [
      "Understanding business ideas",
      "Identifying customers",
      "Basic business planning",
      "Understanding costs and pricing",
    ],
  },

  {
    id: 2,
    icon: "📣",
    category: "Marketing",
    title: "Marketing & Branding",
    description:
      "Learn how to build your brand and reach the right customers.",
    topics: [
      "Building your brand",
      "Creating a marketing strategy",
      "Social media marketing",
      "Customer communication",
    ],
  },

  {
    id: 3,
    icon: "💰",
    category: "Finance",
    title: "Financial Skills",
    description:
      "Understand budgeting, expenses, pricing and basic business finance.",
    topics: [
      "Creating a business budget",
      "Understanding expenses",
      "Setting prices",
      "Tracking income and profit",
    ],
  },

  {
    id: 4,
    icon: "👥",
    category: "Customers",
    title: "Customer Management",
    description:
      "Learn how to understand customers and build long-term relationships.",
    topics: [
      "Understanding customer needs",
      "Collecting feedback",
      "Customer service",
      "Building customer loyalty",
    ],
  },

  {
    id: 5,
    icon: "📱",
    category: "Digital Business",
    title: "Digital Business Skills",
    description:
      "Learn how digital tools can help you promote and grow your business.",
    topics: [
      "Creating an online presence",
      "Social media",
      "Online selling",
      "Digital communication",
    ],
  },

  {
    id: 6,
    icon: "🧠",
    category: "Entrepreneurship",
    title: "Entrepreneurial Skills",
    description:
      "Develop the confidence and skills needed to become a successful entrepreneur.",
    topics: [
      "Decision making",
      "Problem solving",
      "Leadership",
      "Building confidence",
    ],
  },
];


  const currentSection = sections[activeSection];
  const filteredBusinessIdeas = businessIdeas.filter((idea) => {
  const matchesSearch =
    idea.title
      .toLowerCase()
      .includes(ideaSearch.toLowerCase()) ||
    idea.description
      .toLowerCase()
      .includes(ideaSearch.toLowerCase());

  const matchesCategory =
    ideaCategory === "all" ||
    idea.category === ideaCategory;

  const matchesInvestment =
    ideaInvestment === "all" ||
    idea.investment === ideaInvestment;

  const matchesLocation =
    ideaLocation === "all" ||
    idea.location === ideaLocation ||
    idea.location === "Both";

  return (
    matchesSearch &&
    matchesCategory &&
    matchesInvestment &&
    matchesLocation
  );
});

  return (
    <div className="entrepreneurship-dashboard">
        

      {/* HEADER */}

      <section className="entrepreneurship-header">

        <div>
          <span className="entrepreneurship-eyebrow">
            ENTREPRENEURSHIP & BUSINESS
          </span>

          <h1>
            Turn your ideas into opportunities.
          </h1>

          <p>
            Discover business ideas, learn how to start,
            find funding and build the confidence to
            become an entrepreneur.
          </p>
        </div>

        <div className="entrepreneurship-header-icon">
          🚀
        </div>

      </section>


      {/* QUICK NAVIGATION */}

      <section className="entrepreneurship-quick-nav">

        <button
          type="button"
          className={
            activeSection === "ideas"
              ? "entrepreneurship-quick-card active"
              : "entrepreneurship-quick-card"
          }
          onClick={() => setActiveSection("ideas")}
        >
          <span className="entrepreneurship-quick-icon">
            💡
          </span>

          <div>
            <strong>Business Ideas</strong>
            <small>Discover opportunities</small>
          </div>
        </button>


        <button
          type="button"
          className={
            activeSection === "startup"
              ? "entrepreneurship-quick-card active"
              : "entrepreneurship-quick-card"
          }
          onClick={() => setActiveSection("startup")}
        >
          <span className="entrepreneurship-quick-icon">
            🚀
          </span>

          <div>
            <strong>Start a Business</strong>
            <small>Build your idea</small>
          </div>
        </button>


        <button
          type="button"
          className={
            activeSection === "funding"
              ? "entrepreneurship-quick-card active"
              : "entrepreneurship-quick-card"
          }
          onClick={() => setActiveSection("funding")}
        >
          <span className="entrepreneurship-quick-icon">
            💰
          </span>

          <div>
            <strong>Funding & Loans</strong>
            <small>Find financial support</small>
          </div>
        </button>


        <button
          type="button"
          className={
            activeSection === "schemes"
              ? "entrepreneurship-quick-card active"
              : "entrepreneurship-quick-card"
          }
          onClick={() => setActiveSection("schemes")}
        >
          <span className="entrepreneurship-quick-icon">
            🏛️
          </span>

          <div>
            <strong>Government Schemes</strong>
            <small>Explore support programs</small>
          </div>
        </button>


        <button
          type="button"
          className={
            activeSection === "entrepreneurs"
              ? "entrepreneurship-quick-card active"
              : "entrepreneurship-quick-card"
          }
          onClick={() => setActiveSection("entrepreneurs")}
        >
          <span className="entrepreneurship-quick-icon">
            👩‍💼
          </span>

          <div>
            <strong>Women Entrepreneurs</strong>
            <small>Learn from their journeys</small>
          </div>
        </button>


        <button
          type="button"
          className={
            activeSection === "learning"
              ? "entrepreneurship-quick-card active"
              : "entrepreneurship-quick-card"
          }
          onClick={() => setActiveSection("learning")}
        >
          <span className="entrepreneurship-quick-icon">
            📚
          </span>

          <div>
            <strong>Business Learning</strong>
            <small>Build business skills</small>
          </div>
        </button>

        <button
  type="button"
  className={
    activeSection === "rural"
      ? "entrepreneurship-quick-card active"
      : "entrepreneurship-quick-card"
  }
  onClick={() => setActiveSection("rural")}
>
  <span className="entrepreneurship-quick-icon">
    🌾
  </span>

  <div>
    <strong>Rural Accessibility</strong>
    <small>Access local opportunities</small>
  </div>
</button>

      </section>


      {/* MAIN AREA */}

      <section className="entrepreneurship-main">

        {/* SIDEBAR */}

        <aside className="entrepreneurship-sidebar">

          <div className="entrepreneurship-sidebar-title">
            ENTREPRENEUR HUB
          </div>


          <button
            type="button"
            className={
              activeSection === "overview"
                ? "entrepreneurship-sidebar-button active"
                : "entrepreneurship-sidebar-button"
            }
            onClick={() => setActiveSection("overview")}
          >
            🏠 Overview
          </button>


          <button
            type="button"
            className={
              activeSection === "ideas"
                ? "entrepreneurship-sidebar-button active"
                : "entrepreneurship-sidebar-button"
            }
            onClick={() => setActiveSection("ideas")}
          >
            💡 Business Ideas
          </button>


          <button
            type="button"
            className={
              activeSection === "startup"
                ? "entrepreneurship-sidebar-button active"
                : "entrepreneurship-sidebar-button"
            }
            onClick={() => setActiveSection("startup")}
          >
            🚀 Start a Business
          </button>


          <button
            type="button"
            className={
              activeSection === "funding"
                ? "entrepreneurship-sidebar-button active"
                : "entrepreneurship-sidebar-button"
            }
            onClick={() => setActiveSection("funding")}
          >
            💰 Funding & Loans
          </button>


          <button
            type="button"
            className={
              activeSection === "schemes"
                ? "entrepreneurship-sidebar-button active"
                : "entrepreneurship-sidebar-button"
            }
            onClick={() => setActiveSection("schemes")}
          >
            🏛️ Government Schemes
          </button>


          <button
            type="button"
            className={
              activeSection === "entrepreneurs"
                ? "entrepreneurship-sidebar-button active"
                : "entrepreneurship-sidebar-button"
            }
            onClick={() => setActiveSection("entrepreneurs")}
          >
            👩‍💼 Women Entrepreneurs
          </button>


          <button
            type="button"
            className={
              activeSection === "learning"
                ? "entrepreneurship-sidebar-button active"
                : "entrepreneurship-sidebar-button"
            }
            onClick={() => setActiveSection("learning")}
          >
            📚 Business Learning
          </button>

        </aside>


        {/* CONTENT */}

        <div className="entrepreneurship-content">

          <div className="entrepreneurship-content-header">

            <div>

              <span className="entrepreneurship-content-eyebrow">
                {activeSection === "overview"
                  ? "YOUR ENTREPRENEURSHIP SPACE"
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

            <div className="entrepreneurship-overview-grid">

              <div className="entrepreneurship-feature-card">

                <div className="entrepreneurship-feature-icon">
                  💡
                </div>

                <h3>
                  Find a Business Idea
                </h3>

                <p>
                  Explore practical business ideas
                  that can match your skills, interests
                  and available resources.
                </p>

                <button
                  type="button"
                  className="primary-entrepreneurship-button"
                  onClick={() => setActiveSection("ideas")}
                >
                  Explore Ideas
                </button>

              </div>


              <div className="entrepreneurship-feature-card">

                <div className="entrepreneurship-feature-icon">
                  🚀
                </div>

                <h3>
                  Start Your Business
                </h3>

                <p>
                  Understand the important steps,
                  planning and resources needed to
                  turn your idea into a business.
                </p>

                <button
                  type="button"
                  className="primary-entrepreneurship-button"
                  onClick={() => setActiveSection("startup")}
                >
                  Get Started
                </button>

              </div>


              <div className="entrepreneurship-feature-card">

                <div className="entrepreneurship-feature-icon">
                  💰
                </div>

                <h3>
                  Find Funding
                </h3>

                <p>
                  Learn about funding options and
                  financial resources available for
                  aspiring entrepreneurs.
                </p>

                <button
                  type="button"
                  className="primary-entrepreneurship-button"
                  onClick={() => setActiveSection("funding")}
                >
                  Explore Funding
                </button>

              </div>


              <div className="entrepreneurship-feature-card">

                <div className="entrepreneurship-feature-icon">
                  👩‍💼
                </div>

                <h3>
                  Learn From Entrepreneurs
                </h3>

                <p>
                  Discover inspiring entrepreneurial
                  journeys and practical lessons from
                  women building businesses.
                </p>

                <button
                  type="button"
                  className="primary-entrepreneurship-button"
                  onClick={() => setActiveSection("entrepreneurs")}
                >
                  Explore Stories
                </button>

              </div>

            </div>

          )}


          {/* BUSINESS IDEAS */}

{activeSection === "ideas" && (

  <div className="business-ideas-functional">

    {!selectedBusinessIdea ? (

      <>

        {/* SEARCH + FILTERS */}

        <div className="business-ideas-toolbar">

          <div className="business-search">

            <span>🔎</span>

            <input
              type="text"
              placeholder="Search business ideas..."
              value={ideaSearch}
              onChange={(event) =>
                setIdeaSearch(event.target.value)
              }
            />

          </div>


          <div className="business-filter">

            <label>Category</label>

            <select
              value={ideaCategory}
              onChange={(event) =>
                setIdeaCategory(event.target.value)
              }
            >
              <option value="all">
                All Categories
              </option>

              <option value="Home Business">
                Home Business
              </option>

              <option value="Digital">
                Digital
              </option>

              <option value="Food">
                Food
              </option>

              <option value="Rural Opportunity">
                Rural Opportunity
              </option>
            </select>

          </div>


          <div className="business-filter">

            <label>Investment</label>

            <select
              value={ideaInvestment}
              onChange={(event) =>
                setIdeaInvestment(event.target.value)
              }
            >
              <option value="all">
                Any Investment
              </option>

              <option value="Low">
                Low
              </option>

              <option value="Medium">
                Medium
              </option>

              <option value="High">
                High
              </option>

            </select>

          </div>


          <div className="business-filter">

            <label>Location</label>

            <select
              value={ideaLocation}
              onChange={(event) =>
                setIdeaLocation(event.target.value)
              }
            >
              <option value="all">
                All Areas
              </option>

              <option value="Rural">
                Rural
              </option>

              <option value="Urban">
                Urban
              </option>

            </select>

          </div>

        </div>


        {/* RESULTS */}

        <div className="business-results-header">

          <div>

            <span className="business-results-label">
              BUSINESS OPPORTUNITIES
            </span>

            <h3>
              Find an idea that fits you.
            </h3>

          </div>

          <span className="business-results-count">
            {filteredBusinessIdeas.length} ideas
          </span>

        </div>


        {filteredBusinessIdeas.length > 0 ? (

          <div className="entrepreneurship-card-grid">

            {filteredBusinessIdeas.map((idea) => (

              <div
                className="business-idea-card"
                key={idea.id}
              >

                <div className="business-idea-icon">
                  {idea.icon}
                </div>

                <span className="business-idea-category">
                  {idea.category}
                </span>

                <h3>
                  {idea.title}
                </h3>

                <p>
                  {idea.description}
                </p>


                <div className="business-idea-meta">

                  <span>
                    💰 {idea.investment} investment
                  </span>

                  <span>
                    📍 {idea.location}
                  </span>

                </div>


                <button
                  type="button"
                  className="primary-entrepreneurship-button"
                  onClick={() =>
                    setSelectedBusinessIdea(idea)
                  }
                >
                  Explore Idea
                </button>

              </div>

            ))}

          </div>

        ) : (

          <div className="business-no-results">

            <div>
              🔍
            </div>

            <h3>
              No business ideas found
            </h3>

            <p>
              Try changing your search or filters.
            </p>

            <button
              type="button"
              className="primary-entrepreneurship-button"
              onClick={() => {
                setIdeaSearch("");
                setIdeaCategory("all");
                setIdeaInvestment("all");
                setIdeaLocation("all");
              }}
            >
              Clear Filters
            </button>

          </div>

        )}

      </>

    ) : (

      /* BUSINESS IDEA DETAILS */

      <div className="business-idea-details">

        <button
          type="button"
          className="business-back-button"
          onClick={() =>
            setSelectedBusinessIdea(null)
          }
        >
          ← Back to Business Ideas
        </button>


        <div className="business-detail-hero">

          <div className="business-detail-icon">
            {selectedBusinessIdea.icon}
          </div>

          <div>

            <span className="business-idea-category">
              {selectedBusinessIdea.category}
            </span>

            <h2>
              {selectedBusinessIdea.title}
            </h2>

            <p>
              {selectedBusinessIdea.description}
            </p>

          </div>

        </div>


        <div className="business-detail-grid">

          <div className="business-detail-card">

            <span>💰 INVESTMENT</span>

            <strong>
              {selectedBusinessIdea.investment}
            </strong>

          </div>


          <div className="business-detail-card">

            <span>📍 SUITABILITY</span>

            <strong>
              {selectedBusinessIdea.location}
            </strong>

          </div>


          <div className="business-detail-card">

            <span>🛠️ SKILLS</span>

            <strong>
              {selectedBusinessIdea.skills}
            </strong>

          </div>


          <div className="business-detail-card">

            <span>👥 CUSTOMERS</span>

            <strong>
              {selectedBusinessIdea.customers}
            </strong>

          </div>

        </div>


        <div className="business-detail-information">

          <div>

            <h3>
              🚀 How to Start
            </h3>

            <p>
              {selectedBusinessIdea.howToStart}
            </p>

          </div>


          <div>

            <h3>
              📈 Growth Potential
            </h3>

            <p>
              {selectedBusinessIdea.growth}
            </p>

          </div>

        </div>


        <div className="business-detail-action">

          <h3>
            Ready to explore this opportunity?
          </h3>

          <p>
            Start by learning about your market,
            understanding your customers and creating
            a simple business plan.
          </p>

          <button
            type="button"
            className="primary-entrepreneurship-button"
            onClick={() =>
              setActiveSection("startup")
            }
          >
            Start Business Roadmap →
          </button>

        </div>

      </div>

    )}

  </div>

)}

          {/* START BUSINESS */}

{activeSection === "startup" && (

  <div className="startup-business-container">

    {!startupStep ? (

      <>

        {/* STARTUP INTRO */}

        <div className="startup-intro-box">

          <div className="startup-intro-icon">
            🚀
          </div>

          <div>
            <span className="startup-section-label">
              BUSINESS LAUNCH ROADMAP
            </span>

            <h3>
              From Idea to Business
            </h3>

            <p>
              Starting a business becomes easier when you
              follow the right steps. Explore each stage below
              and build your business step by step.
            </p>
          </div>

        </div>


        {/* ROADMAP */}

        <div className="startup-roadmap">

          {/* STEP 1 */}

          <button
            type="button"
            className="startup-roadmap-card"
            onClick={() => setFundingType("loans")}
          >

            <div className="startup-roadmap-number">
              01
            </div>

            <div className="startup-roadmap-content">

              <span>
                START HERE
              </span>

              <h3>
                Choose & Validate Your Idea
              </h3>

              <p>
                Identify a useful idea, understand the problem
                you want to solve and check whether people
                actually need your product or service.
              </p>

            </div>

            <div className="startup-roadmap-arrow">
              →
            </div>

          </button>


          {/* STEP 2 */}

          <button
            type="button"
            className="startup-roadmap-card"
            onClick={() => setFundingType("grants")}
          >

            <div className="startup-roadmap-number">
              02
            </div>

            <div className="startup-roadmap-content">

              <span>
                RESEARCH
              </span>

              <h3>
                Understand Your Market
              </h3>

              <p>
                Learn about your customers, competitors,
                market demand and the opportunities around
                your business idea.
              </p>

            </div>

            <div className="startup-roadmap-arrow">
              →
            </div>

          </button>


          {/* STEP 3 */}

          <button
            type="button"
            className="startup-roadmap-card"
            onClick={() => setFundingType("investment")}
          >

            <div className="startup-roadmap-number">
              03
            </div>

            <div className="startup-roadmap-content">

              <span>
                PLAN
              </span>

              <h3>
                Create Your Business Plan
              </h3>

              <p>
                Define your product, customers, pricing,
                costs, marketing strategy and business goals.
              </p>

            </div>

            <div className="startup-roadmap-arrow">
              →
            </div>

          </button>


          {/* STEP 4 */}

          <button
            type="button"
            className="startup-roadmap-card"
            onClick={() => setStartupStep(4)}
          >

            <div className="startup-roadmap-number">
              04
            </div>

            <div className="startup-roadmap-content">

              <span>
                SET UP
              </span>

              <h3>
                Set Up Your Business
              </h3>

              <p>
                Choose your business structure, understand
                registrations, licenses and other requirements.
              </p>

            </div>

            <div className="startup-roadmap-arrow">
              →
            </div>

          </button>


          {/* STEP 5 */}

          <button
            type="button"
            className="startup-roadmap-card"
            onClick={() => setStartupStep(5)}
          >

            <div className="startup-roadmap-number">
              05
            </div>

            <div className="startup-roadmap-content">

              <span>
                FINANCE
              </span>

              <h3>
                Plan Your Money
              </h3>

              <p>
                Calculate startup costs, pricing, expenses
                and understand how much money your business
                needs.
              </p>

            </div>

            <div className="startup-roadmap-arrow">
              →
            </div>

          </button>


          {/* STEP 6 */}

          <button
            type="button"
            className="startup-roadmap-card"
            onClick={() => setStartupStep(6)}
          >

            <div className="startup-roadmap-number">
              06
            </div>

            <div className="startup-roadmap-content">

              <span>
                LAUNCH
              </span>

              <h3>
                Build & Launch
              </h3>

              <p>
                Prepare your product or service, create your
                brand and start reaching your first customers.
              </p>

            </div>

            <div className="startup-roadmap-arrow">
              →
            </div>

          </button>


          {/* STEP 7 */}

          <button
            type="button"
            className="startup-roadmap-card"
            onClick={() => setStartupStep(7)}
          >

            <div className="startup-roadmap-number">
              07
            </div>

            <div className="startup-roadmap-content">

              <span>
                GROW
              </span>

              <h3>
                Market & Grow
              </h3>

              <p>
                Promote your business, build customer
                relationships and gradually expand.
              </p>

            </div>

            <div className="startup-roadmap-arrow">
              →
            </div>

          </button>

        </div>

      </>

    ) : (

      /* STEP DETAILS */

      <div className="startup-step-details">

        <button
          type="button"
          className="startup-back-button"
          onClick={() => setStartupStep(null)}
        >
          ← Back to Business Roadmap
        </button>


        {startupStep === 1 && (

          <div className="startup-detail-content">

            <div className="startup-detail-hero">

              <div className="startup-detail-icon">
                💡
              </div>

              <div>

                <span>
                  STEP 01 · START HERE
                </span>

                <h2>
                  Choose & Validate Your Idea
                </h2>

                <p>
                  A strong business starts with a real problem,
                  a useful solution and customers who are
                  willing to pay for it.
                </p>

              </div>

            </div>


            <div className="startup-detail-section">

              <h3>
                🔎 What makes a good business idea?
              </h3>

              <p>
                A good business idea should solve a genuine
                problem or satisfy a clear customer need.
                It should also match your skills, resources
                and interests.
              </p>

            </div>


            <div className="startup-checklist-grid">

              <div className="startup-check-card">

                <div>
                  🎯
                </div>

                <h3>
                  Solve a Problem
                </h3>

                <p>
                  Identify a problem that people experience
                  and think about how your business can solve it.
                </p>

              </div>


              <div className="startup-check-card">

                <div>
                  👥
                </div>

                <h3>
                  Know Your Customer
                </h3>

                <p>
                  Think about who would use or purchase your
                  product or service.
                </p>

              </div>


              <div className="startup-check-card">

                <div>
                  💡
                </div>

                <h3>
                  Use Your Strengths
                </h3>

                <p>
                  Consider your existing skills, knowledge,
                  experience and available resources.
                </p>

              </div>


              <div className="startup-check-card">

                <div>
                  📈
                </div>

                <h3>
                  Check Demand
                </h3>

                <p>
                  Find out whether people are already looking
                  for similar products or services.
                </p>

              </div>

            </div>


            <div className="startup-validation-box">

              <span>
                QUICK VALIDATION
              </span>

              <h3>
                Ask yourself these questions
              </h3>

              <div className="startup-question-list">

                <label>
                  <input type="checkbox" />
                  Does my idea solve a real problem?
                </label>

                <label>
                  <input type="checkbox" />
                  Do I know who my customers are?
                </label>

                <label>
                  <input type="checkbox" />
                  Are people likely to pay for it?
                </label>

                <label>
                  <input type="checkbox" />
                  Can I start with the resources I have?
                </label>

                <label>
                  <input type="checkbox" />
                  Have I looked at similar businesses?
                </label>

              </div>

            </div>


            <div className="startup-action-box">

              <div>

                <h3>
                  Ready for the next step?
                </h3>

                <p>
                  Once you have a promising idea, the next
                  step is understanding your market and
                  potential customers.
                </p>

              </div>

              <button
                type="button"
                className="primary-entrepreneurship-button"
                onClick={() => setStartupStep(2)}
              >
                Continue to Market Research →
              </button>

            </div>

          </div>

        )}


        {startupStep === 2 && (

          <div className="startup-detail-content">

            <div className="startup-detail-hero">

              <div className="startup-detail-icon">
                🔎
              </div>

              <div>

                <span>
                  STEP 02 · RESEARCH
                </span>

                <h2>
                  Understand Your Market
                </h2>

                <p>
                  Before investing in your business, understand
                  your customers, competitors and market demand.
                </p>

              </div>

            </div>


            <div className="startup-detail-section">

              <h3>
                👥 Know Your Customers
              </h3>

              <p>
                Identify who needs your product or service.
                Think about their needs, problems, preferences,
                location and spending habits.
              </p>

            </div>


            <div className="startup-detail-section">

              <h3>
                🏪 Study Your Competition
              </h3>

              <p>
                Look at businesses offering similar products
                or services. Understand their pricing,
                strengths, weaknesses and customer experience.
              </p>

            </div>


            <div className="startup-detail-section">

              <h3>
                📊 Check Market Demand
              </h3>

              <p>
                Talk to potential customers, observe local
                demand and research existing businesses before
                making major investments.
              </p>

            </div>


            <div className="startup-action-box">

              <div>

                <h3>
                  Market research complete?
                </h3>

                <p>
                  The next step is turning your research into
                  a practical business plan.
                </p>

              </div>

              <button
                type="button"
                className="primary-entrepreneurship-button"
                onClick={() => setStartupStep(3)}
              >
                Create Business Plan →
              </button>

            </div>

          </div>

        )}


        {startupStep === 3 && (

          <div className="startup-detail-content">

            <div className="startup-detail-hero">

              <div className="startup-detail-icon">
                📋
              </div>

              <div>

                <span>
                  STEP 03 · PLAN
                </span>

                <h2>
                  Create Your Business Plan
                </h2>

                <p>
                  A business plan gives you a clear picture
                  of how your business will operate and grow.
                </p>

              </div>

            </div>


            <div className="startup-checklist-grid">

              <div className="startup-check-card">
                <div>🎯</div>
                <h3>Business Goal</h3>
                <p>
                  Define what you want your business to achieve.
                </p>
              </div>

              <div className="startup-check-card">
                <div>📦</div>
                <h3>Product or Service</h3>
                <p>
                  Clearly describe what you will offer customers.
                </p>
              </div>

              <div className="startup-check-card">
                <div>💰</div>
                <h3>Pricing</h3>
                <p>
                  Decide how much customers will pay and
                  understand your costs.
                </p>
              </div>

              <div className="startup-check-card">
                <div>📣</div>
                <h3>Marketing</h3>
                <p>
                  Decide how customers will discover your business.
                </p>
              </div>

            </div>


            <div className="startup-action-box">

              <div>

                <h3>
                  Your plan is taking shape.
                </h3>

                <p>
                  Next, learn about setting up the business
                  and completing the necessary requirements.
                </p>

              </div>

              <button
                type="button"
                className="primary-entrepreneurship-button"
                onClick={() => setStartupStep(4)}
              >
                Continue to Business Setup →
              </button>

            </div>

          </div>

        )}


        {startupStep === 4 && (

          <div className="startup-detail-content">

            <div className="startup-detail-hero">

              <div className="startup-detail-icon">
                🏢
              </div>

              <div>

                <span>
                  STEP 04 · SET UP
                </span>

                <h2>
                  Set Up Your Business
                </h2>

                <p>
                  Decide how your business will operate and
                  understand the registrations, licenses and
                  requirements that may apply to you.
                </p>

              </div>

            </div>


            <div className="startup-detail-section">

              <h3>
                🏷️ Choose Your Business Structure
              </h3>

              <p>
                Understand the different ways a business can
                be structured and choose an option appropriate
                for your business.
              </p>

            </div>


            <div className="startup-detail-section">

              <h3>
                📄 Understand Registrations
              </h3>

              <p>
                Check which registrations, licenses or permits
                may be required depending on your business,
                location and industry.
              </p>

            </div>


            <div className="startup-detail-section">

              <h3>
                🧾 Keep Your Records
              </h3>

              <p>
                Maintain important business documents,
                financial records and customer information
                in an organized way.
              </p>

            </div>


            <div className="startup-action-box">

              <div>

                <h3>
                  Business setup planned?
                </h3>

                <p>
                  Next, calculate the money you need to start
                  and understand your costs.
                </p>

              </div>

              <button
                type="button"
                className="primary-entrepreneurship-button"
                onClick={() => setStartupStep(5)}
              >
                Plan Your Finances →
              </button>

            </div>

          </div>

        )}


        {startupStep === 5 && (

          <div className="startup-detail-content">

            <div className="startup-detail-hero">

              <div className="startup-detail-icon">
                💰
              </div>

              <div>

                <span>
                  STEP 05 · FINANCE
                </span>

                <h2>
                  Plan Your Money
                </h2>

                <p>
                  Understand how much it will cost to start
                  and operate your business.
                </p>

              </div>

            </div>


            <div className="startup-checklist-grid">

              <div className="startup-check-card">
                <div>🧾</div>
                <h3>Startup Costs</h3>
                <p>
                  List equipment, materials, registration,
                  packaging and other initial expenses.
                </p>
              </div>

              <div className="startup-check-card">
                <div>📦</div>
                <h3>Operating Costs</h3>
                <p>
                  Estimate regular expenses such as supplies,
                  transportation and marketing.
                </p>
              </div>

              <div className="startup-check-card">
                <div>💵</div>
                <h3>Pricing</h3>
                <p>
                  Set prices that cover your costs while
                  remaining attractive to customers.
                </p>
              </div>

              <div className="startup-check-card">
                <div>📊</div>
                <h3>Budget</h3>
                <p>
                  Create a simple budget and track your
                  income and expenses.
                </p>
              </div>

            </div>


            <div className="startup-action-box">

              <div>

                <h3>
                  Ready to launch?
                </h3>

                <p>
                  Once your finances are planned, prepare
                  your product, brand and launch strategy.
                </p>

              </div>

              <button
                type="button"
                className="primary-entrepreneurship-button"
                onClick={() => setStartupStep(6)}
              >
                Prepare for Launch →
              </button>

            </div>

          </div>

        )}


        {startupStep === 6 && (

          <div className="startup-detail-content">

            <div className="startup-detail-hero">

              <div className="startup-detail-icon">
                🚀
              </div>

              <div>

                <span>
                  STEP 06 · LAUNCH
                </span>

                <h2>
                  Build & Launch
                </h2>

                <p>
                  Turn your plan into something customers can
                  actually see, use and buy.
                </p>

              </div>

            </div>


            <div className="startup-detail-section">

              <h3>
                📦 Prepare Your Product or Service
              </h3>

              <p>
                Make sure your product or service is ready,
                reliable and clearly presented to customers.
              </p>

            </div>


            <div className="startup-detail-section">

              <h3>
                🎨 Build Your Brand
              </h3>

              <p>
                Choose a business name, visual identity,
                packaging and communication style that
                represents your business.
              </p>

            </div>


            <div className="startup-detail-section">

              <h3>
                🛒 Get Your First Customers
              </h3>

              <p>
                Start with a small customer group, collect
                feedback and improve your offering.
              </p>

            </div>


            <div className="startup-action-box">

              <div>

                <h3>
                  Your business is ready to grow.
                </h3>

                <p>
                  The final stage is marketing your business
                  and building a strong customer base.
                </p>

              </div>

              <button
                type="button"
                className="primary-entrepreneurship-button"
                onClick={() => setStartupStep(7)}
              >
                Learn How to Grow →
              </button>

            </div>

          </div>

        )}


        {startupStep === 7 && (

          <div className="startup-detail-content">

            <div className="startup-detail-hero">

              <div className="startup-detail-icon">
                📈
              </div>

              <div>

                <span>
                  STEP 07 · GROW
                </span>

                <h2>
                  Market & Grow
                </h2>

                <p>
                  Build awareness, retain customers and use
                  feedback to improve your business.
                </p>

              </div>

            </div>


            <div className="startup-checklist-grid">

              <div className="startup-check-card">
                <div>📣</div>
                <h3>Marketing</h3>
                <p>
                  Use suitable online and offline channels
                  to reach potential customers.
                </p>
              </div>

              <div className="startup-check-card">
                <div>❤️</div>
                <h3>Customer Relationships</h3>
                <p>
                  Listen to customers and provide a
                  consistent experience.
                </p>
              </div>

              <div className="startup-check-card">
                <div>📊</div>
                <h3>Track Performance</h3>
                <p>
                  Monitor sales, costs, customers and
                  other important business metrics.
                </p>
              </div>

              <div className="startup-check-card">
                <div>🌱</div>
                <h3>Expand Carefully</h3>
                <p>
                  Introduce new products, markets or services
                  when your business is ready.
                </p>
              </div>

            </div>


            <div className="startup-completion-box">

              <div className="startup-completion-icon">
                🎉
              </div>

              <h3>
                You have the roadmap.
              </h3>

              <p>
                Starting a business is a journey. Start small,
                learn continuously, listen to your customers
                and improve as you grow.
              </p>

              <button
                type="button"
                className="primary-entrepreneurship-button"
                onClick={() => setStartupStep(null)}
              >
                Back to Business Roadmap
              </button>

            </div>

          </div>

        )}

      </div>

    )}

  </div>

)}
          {/* FUNDING & LOANS */}

{activeSection === "funding" && (

  <div className="funding-section">

  {!fundingType ? (

    <>
      {/* FUNDING INTRO */}

      <div className="funding-intro-box">

        <div className="funding-intro-icon">
          💰
        </div>

        <div>
          <span className="funding-section-label">
            FINANCIAL SUPPORT
          </span>

          <h3>
            Find the right funding for your business.
          </h3>

          <p>
            Explore loans, grants and investment options
            that can help you start, operate or grow your
            business.
          </p>
        </div>

      </div>


      {/* FUNDING OPTIONS */}

      <div className="funding-option-grid">

        <div className="funding-option-card">

          <div className="funding-option-icon">
            🏦
          </div>

          <span className="funding-option-label">
            LOANS
          </span>

          <h3>
            Business Loans
          </h3>

          <p>
            Borrow money from banks or financial institutions
            to start, purchase equipment or expand your business.
          </p>

          <div className="funding-card-points">
            <span>✓ Working capital</span>
            <span>✓ Equipment & expansion</span>
            <span>✓ Business setup</span>
          </div>

          <button
            type="button"
            className="primary-entrepreneurship-button"
            onClick={() => setFundingType("loans")}
          >
            Explore Loans →
          </button>

        </div>


        <div className="funding-option-card">

          <div className="funding-option-icon">
            🎁
          </div>

          <span className="funding-option-label">
            GRANTS
          </span>

          <h3>
            Grants & Financial Support
          </h3>

          <p>
            Explore programs that may provide financial
            assistance or support for eligible entrepreneurs.
          </p>

          <div className="funding-card-points">
            <span>✓ Startup support</span>
            <span>✓ Women-focused programs</span>
            <span>✓ Business development</span>
          </div>

          <button
            type="button"
            className="primary-entrepreneurship-button"
            onClick={() => setFundingType("grants")}
          >
            Explore Grants →
          </button>

        </div>


        <div className="funding-option-card">

          <div className="funding-option-icon">
            🤝
          </div>

          <span className="funding-option-label">
            INVESTMENT
          </span>

          <h3>
            Investors & Partners
          </h3>

          <p>
            Learn how entrepreneurs can approach investors,
            partners and other sources of business capital.
          </p>

          <div className="funding-card-points">
            <span>✓ Startup investment</span>
            <span>✓ Business partnerships</span>
            <span>✓ Growth capital</span>
          </div>

          <button
            type="button"
            className="primary-entrepreneurship-button"
            onClick={() => setFundingType("investment")}
          >
            Explore Investment →
          </button>

        </div>

      </div>


      {/* FUNDING GUIDE */}

      <div className="funding-guide">

        <div className="funding-guide-header">

          <div>

            <span className="funding-section-label">
              FUNDING GUIDE
            </span>

            <h3>
              Before applying for funding
            </h3>

          </div>

          <div className="funding-guide-icon">
            📋
          </div>

        </div>


        <div className="funding-guide-grid">

          <div className="funding-guide-step">
            <span>01</span>

            <div>
              <h4>Know your funding need</h4>

              <p>
                Calculate how much money your business
                actually needs and what it will be used for.
              </p>
            </div>
          </div>


          <div className="funding-guide-step">
            <span>02</span>

            <div>
              <h4>Prepare your business plan</h4>

              <p>
                Clearly explain your business idea,
                customers, costs and growth plans.
              </p>
            </div>
          </div>


          <div className="funding-guide-step">
            <span>03</span>

            <div>
              <h4>Check eligibility</h4>

              <p>
                Different funding programs have different
                eligibility requirements and documents.
              </p>
            </div>
          </div>


          <div className="funding-guide-step">
            <span>04</span>

            <div>
              <h4>Compare your options</h4>

              <p>
                Compare costs, repayment requirements,
                ownership and other conditions.
              </p>
            </div>
          </div>

        </div>

      </div>

    </>

  ) : (

    /* =====================================================
       FUNDING DETAILS
       ===================================================== */

    <div className="funding-detail-page">

      <button
        type="button"
        className="funding-back-button"
        onClick={() => setFundingType(null)}
      >
        ← Back to Funding
      </button>


      {/* LOANS */}

      {fundingType === "loans" && (

        <div className="funding-detail-content">

          <div className="funding-detail-hero">

            <div className="funding-detail-icon">
              🏦
            </div>

            <div>

              <span className="funding-option-label">
                BUSINESS FINANCING
              </span>

              <h2>
                Business Loans
              </h2>

              <p>
                Business loans can provide capital for
                starting, operating or expanding a business.
              </p>

            </div>

          </div>


          <div className="funding-detail-grid">

            <div className="funding-detail-card">
              <span>💼 USE FOR</span>
              <strong>
                Business setup, equipment, inventory and working capital
              </strong>
            </div>

            <div className="funding-detail-card">
              <span>🏦 SOURCE</span>
              <strong>
                Banks and financial institutions
              </strong>
            </div>

            <div className="funding-detail-card">
              <span>📄 PREPARE</span>
              <strong>
                Business plan, financial information and required documents
              </strong>
            </div>

            <div className="funding-detail-card">
              <span>⚠️ REMEMBER</span>
              <strong>
                Loans generally need to be repaid with applicable charges
              </strong>
            </div>

          </div>


          <div className="funding-detail-information">

            <div>

              <h3>
                📋 Before applying
              </h3>

              <ul>
                <li>Know exactly how much funding you need.</li>
                <li>Prepare a clear business plan.</li>
                <li>Estimate your expected costs and revenue.</li>
                <li>Check the lender's eligibility requirements.</li>
                <li>Understand repayment terms before accepting.</li>
              </ul>

            </div>


            <div>

              <h3>
                💡 Good practice
              </h3>

              <p>
                Compare multiple financing options and understand
                the total cost of borrowing before making a decision.
              </p>

            </div>

          </div>

        </div>

      )}


      {/* GRANTS */}

      {fundingType === "grants" && (

        <div className="funding-detail-content">

          <div className="funding-detail-hero">

            <div className="funding-detail-icon">
              🎁
            </div>

            <div>

              <span className="funding-option-label">
                FINANCIAL SUPPORT
              </span>

              <h2>
                Grants & Financial Support
              </h2>

              <p>
                Grants and support programs may help eligible
                entrepreneurs with specific business activities.
              </p>

            </div>

          </div>


          <div className="funding-detail-grid">

            <div className="funding-detail-card">
              <span>🎯 PURPOSE</span>
              <strong>
                Startup, development or specific business activities
              </strong>
            </div>

            <div className="funding-detail-card">
              <span>👩‍💼 FOCUS</span>
              <strong>
                Some programs may target women or specific groups
              </strong>
            </div>

            <div className="funding-detail-card">
              <span>📄 REQUIREMENTS</span>
              <strong>
                Eligibility and documents vary by program
              </strong>
            </div>

            <div className="funding-detail-card">
              <span>🔎 IMPORTANT</span>
              <strong>
                Always verify current program information before applying
              </strong>
            </div>

          </div>


          <div className="funding-detail-information">

            <div>

              <h3>
                📋 What to prepare
              </h3>

              <ul>
                <li>Business idea or business plan.</li>
                <li>Estimated project cost.</li>
                <li>Identity and business documents where required.</li>
                <li>Information about the proposed business activity.</li>
                <li>Any documents specifically requested by the program.</li>
              </ul>

            </div>


            <div>

              <h3>
                ⚠️ Important
              </h3>

              <p>
                Grant availability, eligibility and application
                requirements can change. Verify the current
                information from the official program source.
              </p>

            </div>

          </div>

        </div>

      )}


      {/* INVESTMENT */}

      {fundingType === "investment" && (

        <div className="funding-detail-content">

          <div className="funding-detail-hero">

            <div className="funding-detail-icon">
              🤝
            </div>

            <div>

              <span className="funding-option-label">
                BUSINESS INVESTMENT
              </span>

              <h2>
                Investors & Partners
              </h2>

              <p>
                Investors can provide capital to businesses with
                growth potential, often in exchange for an ownership
                interest or another agreed arrangement.
              </p>

            </div>

          </div>


          <div className="funding-detail-grid">

            <div className="funding-detail-card">
              <span>🚀 SUITABLE FOR</span>
              <strong>
                Businesses with strong growth potential
              </strong>
            </div>

            <div className="funding-detail-card">
              <span>💡 WHAT YOU NEED</span>
              <strong>
                Strong idea, business model and growth plan
              </strong>
            </div>

            <div className="funding-detail-card">
              <span>📊 SHOW</span>
              <strong>
                Market opportunity, customers and business potential
              </strong>
            </div>

            <div className="funding-detail-card">
              <span>🤝 EXPECT</span>
              <strong>
                Possible ownership or agreed investment terms
              </strong>
            </div>

          </div>


          <div className="funding-detail-information">

            <div>

              <h3>
                📋 Prepare your pitch
              </h3>

              <ul>
                <li>Clearly explain the problem you are solving.</li>
                <li>Show your product or service.</li>
                <li>Explain who your customers are.</li>
                <li>Present your business model.</li>
                <li>Explain how the investment will be used.</li>
              </ul>

            </div>


            <div>

              <h3>
                💡 Remember
              </h3>

              <p>
                Understand ownership, responsibilities and all
                investment terms carefully before entering an agreement.
              </p>

            </div>

          </div>

        </div>

      )}

    </div>

)}

  </div>

)}

          {/* GOVERNMENT SCHEMES */}

{activeSection === "schemes" && (

  <div className="government-schemes-section">

    {/* INTRO */}

    <div className="government-schemes-intro">

      <div className="government-schemes-intro-icon">
        🏛️
      </div>

      <div>
        <span className="government-schemes-label">
          GOVERNMENT SUPPORT
        </span>

        <h3>
          Government Schemes for Women Entrepreneurs
        </h3>

        <p>
          Explore government initiatives that can support
          women entrepreneurs through loans, financial
          assistance, skill development and business support.
        </p>
      </div>

    </div>


    {/* SCHEME CARDS */}

    <div className="government-schemes-grid">

      {/* MUDRA */}

      <div className="government-scheme-card">

        <div className="government-scheme-icon">
          💰
        </div>

        <span className="government-scheme-category">
          BUSINESS LOAN
        </span>

        <h3>
          Pradhan Mantri MUDRA Yojana
        </h3>

        <p>
          Provides institutional credit to micro and small
          businesses for starting or expanding eligible
          income-generating activities.
        </p>

        <div className="government-scheme-details">

          <div>
            <span>🎯 SUPPORT</span>
            <strong>Micro business financing</strong>
          </div>

          <div>
            <span>👩‍💼 USE FOR</span>
            <strong>Starting or expanding a business</strong>
          </div>

        </div>

        <a
          href="https://www.mudra.org.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="government-scheme-button"
        >
          Visit Official Website →
        </a>

      </div>


      {/* STAND-UP INDIA */}

      <div className="government-scheme-card">

        <div className="government-scheme-icon">
          🚀
        </div>

        <span className="government-scheme-category">
          ENTREPRENEURSHIP
        </span>

        <h3>
          Stand-Up India
        </h3>

        <p>
          Supports eligible women and SC/ST entrepreneurs
          in setting up new greenfield enterprises.
        </p>

        <div className="government-scheme-details">

          <div>
            <span>🎯 SUPPORT</span>
            <strong>Bank financing</strong>
          </div>

          <div>
            <span>🏢 FOCUS</span>
            <strong>New enterprises</strong>
          </div>

        </div>

        <a
          href="https://www.standupmitra.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="government-scheme-button"
        >
          Visit Official Website →
        </a>

      </div>


      {/* PMEGP */}

      <div className="government-scheme-card">

        <div className="government-scheme-icon">
          🏭
        </div>

        <span className="government-scheme-category">
          BUSINESS DEVELOPMENT
        </span>

        <h3>
          Prime Minister's Employment Generation Programme
        </h3>

        <p>
          A credit-linked subsidy programme supporting
          eligible entrepreneurs in setting up micro enterprises.
        </p>

        <div className="government-scheme-details">

          <div>
            <span>🎯 SUPPORT</span>
            <strong>Credit-linked subsidy</strong>
          </div>

          <div>
            <span>📍 FOCUS</span>
            <strong>Micro enterprises</strong>
          </div>

        </div>

        <a
          href="https://www.kviconline.gov.in/pmegpeportal/"
          target="_blank"
          rel="noopener noreferrer"
          className="government-scheme-button"
        >
          Visit Official Website →
        </a>

      </div>


      {/* UDYAM */}

      <div className="government-scheme-card">

        <div className="government-scheme-icon">
          📋
        </div>

        <span className="government-scheme-category">
          MSME
        </span>

        <h3>
          Udyam Registration
        </h3>

        <p>
          Official MSME registration that can help eligible
          enterprises access various government benefits
          and schemes.
        </p>

        <div className="government-scheme-details">

          <div>
            <span>🏢 FOR</span>
            <strong>MSME enterprises</strong>
          </div>

          <div>
            <span>📄 PURPOSE</span>
            <strong>MSME registration</strong>
          </div>

        </div>

        <a
          href="https://udyamregistration.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="government-scheme-button"
        >
          Visit Official Website →
        </a>

      </div>


      {/* WOMEN ENTREPRENEURSHIP PLATFORM */}

      <div className="government-scheme-card">

        <div className="government-scheme-icon">
          👩‍💼
        </div>

        <span className="government-scheme-category">
          WOMEN ENTREPRENEURS
        </span>

        <h3>
          WEP — Women Entrepreneurship Platform
        </h3>

        <p>
          A platform focused on helping women entrepreneurs
          access information, networks, learning opportunities
          and ecosystem support.
        </p>

        <div className="government-scheme-details">

          <div>
            <span>🎯 FOCUS</span>
            <strong>Women entrepreneurs</strong>
          </div>

          <div>
            <span>🤝 SUPPORT</span>
            <strong>Networks and resources</strong>
          </div>

        </div>

        <a
          href="https://wep.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="government-scheme-button"
        >
          Visit Official Website →
        </a>

      </div>


      {/* NSWS */}

      <div className="government-scheme-card">

        <div className="government-scheme-icon">
          🏛️
        </div>

        <span className="government-scheme-category">
          BUSINESS SETUP
        </span>

        <h3>
          National Single Window System
        </h3>

        <p>
          Helps businesses identify and access approvals,
          registrations and clearances required for setting
          up or operating a business.
        </p>

        <div className="government-scheme-details">

          <div>
            <span>📄 PURPOSE</span>
            <strong>Business approvals</strong>
          </div>

          <div>
            <span>🏢 USE FOR</span>
            <strong>Business setup</strong>
          </div>

        </div>

        <a
          href="https://www.nsws.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="government-scheme-button"
        >
          Visit Official Website →
        </a>

      </div>

    </div>


    {/* IMPORTANT NOTICE */}

    <div className="government-schemes-notice">

      <div className="government-schemes-notice-icon">
        ⚠️
      </div>

      <div>

        <h3>
          Before applying
        </h3>

        <p>
          Eligibility, benefits, loan limits, subsidies,
          documents and application procedures can change.
          Always verify the latest information on the official
          government website before applying.
        </p>

      </div>

    </div>

  </div>

)}

{activeSection === "entrepreneurs" && (

  <div className="women-entrepreneurs-section">

    {!selectedEntrepreneur ? (

      <>
        <div className="women-entrepreneurs-intro">

          <div className="women-entrepreneurs-intro-icon">
            👩‍💼
          </div>

          <div>
            <span className="entrepreneurs-section-label">
              WOMEN WHO LEAD
            </span>

            <h3>
              Learn from Women Entrepreneurs
            </h3>

            <p>
              Discover inspiring entrepreneurial journeys,
              challenges, lessons and ideas from women who
              built businesses and created opportunities.
            </p>
          </div>

        </div>


        <div className="women-entrepreneurs-grid">

          <div className="woman-entrepreneur-card">

            <div className="woman-entrepreneur-avatar">
              👩🏻‍💼
            </div>

            <span className="woman-entrepreneur-category">
              SOCIAL IMPACT
            </span>

            <h3>
              Building Opportunities for Women
            </h3>

            <p>
              Learn how women entrepreneurs can create
              businesses while also creating opportunities
              for other women in their communities.
            </p>

            <div className="woman-entrepreneur-tags">
              <span>Leadership</span>
              <span>Social Impact</span>
            </div>

            <button
              type="button"
              className="primary-entrepreneurship-button"
              onClick={() =>
                setSelectedEntrepreneur({
                  title: "Building Opportunities for Women",
                  category: "SOCIAL IMPACT",
                  icon: "👩🏻‍💼",
                  introduction:
                    "Entrepreneurship can become a powerful way to create economic opportunities, support communities and encourage other women to become financially independent.",
                  journey:
                    "Many women entrepreneurs begin with a small idea based on a problem they understand personally. They start with limited resources, learn from customers and gradually build their businesses.",
                  challenges:
                    "Common challenges include limited access to capital, balancing responsibilities, finding customers and building confidence.",
                  lessons:
                    "Start small, understand your customers, keep learning and build a strong support network around your business.",
                  advice:
                    "Do not wait until everything is perfect. Start with what you have, learn from every step and improve as you grow."
                })
              }
            >
              Explore Journey →
            </button>

          </div>


          <div className="woman-entrepreneur-card">

            <div className="woman-entrepreneur-avatar">
              👩🏽‍💻
            </div>

            <span className="woman-entrepreneur-category">
              DIGITAL BUSINESS
            </span>

            <h3>
              From Skills to a Digital Business
            </h3>

            <p>
              Explore how skills such as design, technology,
              writing and social media can become valuable
              digital services.
            </p>

            <div className="woman-entrepreneur-tags">
              <span>Technology</span>
              <span>Freelancing</span>
            </div>

            <button
              type="button"
              className="primary-entrepreneurship-button"
              onClick={() =>
                setSelectedEntrepreneur({
                  title: "From Skills to a Digital Business",
                  category: "DIGITAL BUSINESS",
                  icon: "👩🏽‍💻",
                  introduction:
                    "Digital skills can become the foundation of a flexible business that can serve customers locally as well as from anywhere in the world.",
                  journey:
                    "The journey often begins by choosing one valuable skill, creating a portfolio and working with a few initial clients. Over time, experience and customer relationships can turn freelance work into a sustainable business.",
                  challenges:
                    "Finding the first customers, developing a strong portfolio and maintaining consistent income can be challenging in the beginning.",
                  lessons:
                    "Focus on one skill, build real projects, communicate professionally and continuously improve your expertise.",
                  advice:
                    "Your skills have value. Start by solving a small problem for a real customer and use every project to build your reputation."
                })
              }
            >
              Explore Journey →
            </button>

          </div>


          <div className="woman-entrepreneur-card">

            <div className="woman-entrepreneur-avatar">
              👩🏾‍🍳
            </div>

            <span className="woman-entrepreneur-category">
              LOCAL BUSINESS
            </span>

            <h3>
              Turning a Local Skill into a Business
            </h3>

            <p>
              Discover how cooking, crafts, agriculture and
              other local skills can become sustainable
              businesses.
            </p>

            <div className="woman-entrepreneur-tags">
              <span>Local Business</span>
              <span>Community</span>
            </div>

            <button
              type="button"
              className="primary-entrepreneurship-button"
              onClick={() =>
                setSelectedEntrepreneur({
                  title: "Turning a Local Skill into a Business",
                  category: "LOCAL BUSINESS",
                  icon: "👩🏾‍🍳",
                  introduction:
                    "Local knowledge and traditional skills can become valuable business opportunities when combined with good planning, quality and customer understanding.",
                  journey:
                    "A local business can begin from home with a small number of products. As demand increases, the entrepreneur can improve packaging, branding and distribution.",
                  challenges:
                    "Managing production, maintaining quality and reaching customers beyond the local community can require patience and planning.",
                  lessons:
                    "Know your local market, maintain quality and build trust with customers before expanding.",
                  advice:
                    "Your existing skills can be the starting point for your business. Look around you and identify what people already value."
                })
              }
            >
              Explore Journey →
            </button>

          </div>


          <div className="woman-entrepreneur-card">

            <div className="woman-entrepreneur-avatar">
              👩🏽‍🎨
            </div>

            <span className="woman-entrepreneur-category">
              CREATIVE BUSINESS
            </span>

            <h3>
              Creativity into Entrepreneurship
            </h3>

            <p>
              Learn how creativity, fashion, handmade products
              and design can be transformed into a business.
            </p>

            <div className="woman-entrepreneur-tags">
              <span>Creativity</span>
              <span>Fashion</span>
            </div>

            <button
              type="button"
              className="primary-entrepreneurship-button"
              onClick={() =>
                setSelectedEntrepreneur({
                  title: "Creativity into Entrepreneurship",
                  category: "CREATIVE BUSINESS",
                  icon: "👩🏽‍🎨",
                  introduction:
                    "Creative skills can become a strong entrepreneurial foundation when creativity is combined with customer needs and effective business planning.",
                  journey:
                    "Many creative businesses start with handmade products, custom designs or small collections. The entrepreneur gradually develops a recognizable style and builds a customer community.",
                  challenges:
                    "Standing out in a competitive market, pricing creative work and maintaining consistent production can be difficult.",
                  lessons:
                    "Develop a unique identity, understand your customers and never undervalue your work.",
                  advice:
                    "Your creativity is an asset. Build a small collection, show your work and let customer feedback guide your next steps."
                })
              }
            >
              Explore Journey →
            </button>

          </div>

        </div>
      </>

    ) : (

      <div className="entrepreneur-journey-details">

        <button
          type="button"
          className="entrepreneur-journey-back"
          onClick={() => setSelectedEntrepreneur(null)}
        >
          ← Back to Women Entrepreneurs
        </button>


        <div className="entrepreneur-journey-hero">

          <div className="entrepreneur-journey-icon">
            {selectedEntrepreneur.icon}
          </div>

          <div>

            <span>
              {selectedEntrepreneur.category}
            </span>

            <h2>
              {selectedEntrepreneur.title}
            </h2>

            <p>
              {selectedEntrepreneur.introduction}
            </p>

          </div>

        </div>


        <div className="entrepreneur-journey-grid">

          <div className="entrepreneur-journey-card">

            <div>
              🚀
            </div>

            <span>
              THE JOURNEY
            </span>

            <h3>
              Starting Small
            </h3>

            <p>
              {selectedEntrepreneur.journey}
            </p>

          </div>


          <div className="entrepreneur-journey-card">

            <div>
              ⚡
            </div>

            <span>
              CHALLENGES
            </span>

            <h3>
              Challenges Along the Way
            </h3>

            <p>
              {selectedEntrepreneur.challenges}
            </p>

          </div>


          <div className="entrepreneur-journey-card">

            <div>
              💡
            </div>

            <span>
              LESSONS
            </span>

            <h3>
              Lessons to Remember
            </h3>

            <p>
              {selectedEntrepreneur.lessons}
            </p>

          </div>

        </div>


        <div className="entrepreneur-advice-box">

          <div className="entrepreneur-advice-icon">
            💬
          </div>

          <div>

            <span>
              ENTREPRENEUR'S ADVICE
            </span>

            <h3>
              One idea can be the beginning.
            </h3>

            <p>
              {selectedEntrepreneur.advice}
            </p>

          </div>

        </div>


        <div className="entrepreneur-journey-action">

          <h3>
            Ready to begin your own journey?
          </h3>

          <p>
            Explore business ideas and start building
            your own entrepreneurial roadmap.
          </p>

          <button
            type="button"
            className="primary-entrepreneurship-button"
            onClick={() => {
              setSelectedEntrepreneur(null);
              setActiveSection("ideas");
            }}
          >
            Explore Business Ideas →
          </button>

        </div>

      </div>

    )}

  </div>

)}
          {/* BUSINESS LEARNING */}

{activeSection === "learning" && (

  <div className="business-learning-section">

    {!selectedCourse ? (

      <>

        <div className="business-learning-intro">

          <div className="business-learning-intro-icon">
            📚
          </div>

          <div>
            <span className="business-learning-label">
              ENTREPRENEURSHIP ACADEMY
            </span>

            <h3>
              Learn the skills to build your business.
            </h3>

            <p>
              Build practical knowledge in business,
              marketing, finance, customers and digital
              entrepreneurship.
            </p>
          </div>

        </div>


        <div className="business-learning-filter">

          <button
            type="button"
            className={
              learningCategory === "all"
                ? "learning-filter-button active"
                : "learning-filter-button"
            }
            onClick={() => setLearningCategory("all")}
          >
            All Courses
          </button>

          <button
            type="button"
            className={
              learningCategory === "Business Basics"
                ? "learning-filter-button active"
                : "learning-filter-button"
            }
            onClick={() =>
              setLearningCategory("Business Basics")
            }
          >
            Business
          </button>

          <button
            type="button"
            className={
              learningCategory === "Marketing"
                ? "learning-filter-button active"
                : "learning-filter-button"
            }
            onClick={() =>
              setLearningCategory("Marketing")
            }
          >
            Marketing
          </button>

          <button
            type="button"
            className={
              learningCategory === "Finance"
                ? "learning-filter-button active"
                : "learning-filter-button"
            }
            onClick={() =>
              setLearningCategory("Finance")
            }
          >
            Finance
          </button>

          <button
            type="button"
            className={
              learningCategory === "Digital Business"
                ? "learning-filter-button active"
                : "learning-filter-button"
            }
            onClick={() =>
              setLearningCategory("Digital Business")
            }
          >
            Digital
          </button>

          <button
            type="button"
            className={
              learningCategory === "Entrepreneurship"
                ? "learning-filter-button active"
                : "learning-filter-button"
            }
            onClick={() =>
              setLearningCategory("Entrepreneurship")
            }
          >
            Entrepreneurship
          </button>

        </div>


        <div className="business-learning-grid">

          {businessCourses
            .filter(
              (course) =>
                learningCategory === "all" ||
                course.category === learningCategory
            )
            .map((course) => (

              <div
                className="business-learning-card"
                key={course.id}
              >

                <div className="business-learning-icon">
                  {course.icon}
                </div>

                <span className="business-learning-category">
                  {course.category}
                </span>

                <h3>
                  {course.title}
                </h3>

                <p>
                  {course.description}
                </p>

                <div className="business-learning-topics">

                  <strong>
                    What you'll learn
                  </strong>

                  {course.topics.slice(0, 3).map((topic) => (
                    <span key={topic}>
                      ✓ {topic}
                    </span>
                  ))}

                </div>

                <button
                  type="button"
                  className="primary-entrepreneurship-button"
                  onClick={() =>
                    setSelectedCourse(course)
                  }
                >
                  Start Learning →
                </button>

              </div>

            ))}

        </div>

      </>

    ) : (

      <div className="business-course-details">

        <button
          type="button"
          className="business-back-button"
          onClick={() => setSelectedCourse(null)}
        >
          ← Back to Business Learning
        </button>


        <div className="business-course-hero">

          <div className="business-course-icon">
            {selectedCourse.icon}
          </div>

          <div>

            <span className="business-learning-category">
              {selectedCourse.category}
            </span>

            <h2>
              {selectedCourse.title}
            </h2>

            <p>
              {selectedCourse.description}
            </p>

          </div>

        </div>


        <div className="business-course-content">

          <h3>
            📚 What You'll Learn
          </h3>

          <div className="business-course-topic-grid">

            {selectedCourse.topics.map((topic, index) => (

              <div
                className="business-course-topic"
                key={topic}
              >

                <span>
                  0{index + 1}
                </span>

                <strong>
                  {topic}
                </strong>

              </div>

            ))}

          </div>

        </div>


        <div className="business-course-action">

          <div>

            <h3>
              Ready to build your knowledge?
            </h3>

            <p>
              Work through these topics step by step
              and apply what you learn to your own
              business idea.
            </p>

          </div>

          <button
            type="button"
            className="primary-entrepreneurship-button"
            onClick={() => setSelectedCourse(null)}
          >
            Back to Courses
          </button>

        </div>

      </div>

    )}

  </div>

)}
{/* RURAL ACCESSIBILITY */}

{activeSection === "rural" && (

  <>

    {/* RURAL ACCESS HERO */}

<div className="rural-access-hero">

  <div className="rural-access-hero-icon">
    🌾
  </div>

  <div>
    <span className="rural-access-label">
      RURAL ACCESSIBILITY
    </span>

    <h3>
      Opportunities should reach every woman.
    </h3>

    <p>
      Discover jobs, learning opportunities, business
      resources, financial support and community services
      designed to make opportunities more accessible to
      women in rural areas.
    </p>
  </div>

</div>

{/* RURAL QUICK ACCESS */}

<div className="rural-access-section-heading">

  <span>
    EXPLORE SUPPORT
  </span>

  <h3>
    What are you looking for?
  </h3>

  <p>
    Choose a resource based on what you need today.
  </p>

</div>


<div className="rural-access-grid">

  {/* LOCAL JOBS */}

  <div className="rural-access-card">

    <div className="rural-access-card-icon">
      💼
    </div>

    <span>
      EMPLOYMENT
    </span>

    <h3>
      Local Jobs
    </h3>

    <p>
      Find employment opportunities available in your
      local community and nearby areas.
    </p>

    <button
      type="button"
      className="primary-entrepreneurship-button"
      onClick={() => setActiveSection("career")}
    >
      Explore Jobs →
    </button>

  </div>


  {/* BUSINESS */}

  <div className="rural-access-card">

    <div className="rural-access-card-icon">
      🌱
    </div>

    <span>
      ENTREPRENEURSHIP
    </span>

    <h3>
      Rural Business
    </h3>

    <p>
      Explore business opportunities based on local
      skills, resources and community needs.
    </p>

    <button
      type="button"
      className="primary-entrepreneurship-button"
      onClick={() => setActiveSection("ideas")}
    >
      Explore Ideas →
    </button>

  </div>


  {/* LEARNING */}

  <div className="rural-access-card">

    <div className="rural-access-card-icon">
      📚
    </div>

    <span>
      EDUCATION
    </span>

    <h3>
      Accessible Learning
    </h3>

    <p>
      Build career and business skills using simple,
      accessible learning resources.
    </p>

    <button
      type="button"
      className="primary-entrepreneurship-button"
      onClick={() => setActiveSection("learning")}
    >
      Start Learning →
    </button>

  </div>


  {/* FINANCIAL SUPPORT */}

  <div className="rural-access-card">

    <div className="rural-access-card-icon">
      💰
    </div>

    <span>
      FINANCIAL SUPPORT
    </span>

    <h3>
      Financial Resources
    </h3>

    <p>
      Explore funding, loans and financial resources
      that may help you start or grow.
    </p>

    <button
      type="button"
      className="primary-entrepreneurship-button"
      onClick={() => setActiveSection("funding")}
    >
      Explore Funding →
    </button>

  </div>


  {/* GOVERNMENT */}

  <div className="rural-access-card">

    <div className="rural-access-card-icon">
      🏛️
    </div>

    <span>
      GOVERNMENT SUPPORT
    </span>

    <h3>
      Government Schemes
    </h3>

    <p>
      Discover government programs and support
      available for women and small businesses.
    </p>

    <button
      type="button"
      className="primary-entrepreneurship-button"
      onClick={() => setActiveSection("schemes")}
    >
      Explore Schemes →
    </button>

  </div>


  {/* COMMUNITY */}

  <div className="rural-access-card">

    <div className="rural-access-card-icon">
      📍
    </div>

    <span>
      COMMUNITY
    </span>

    <h3>
      Support Centres
    </h3>

    <p>
      Find community resources and support services
      available to women in rural areas.
    </p>

    <button
      type="button"
      className="primary-entrepreneurship-button"
    >
      Find Support →
    </button>

  </div>

</div>


{/* LOW CONNECTIVITY */}

<div className="rural-connectivity-box">

  <div className="rural-connectivity-icon">
    📶
  </div>

  <div>

    <span className="rural-access-label">
      ACCESSIBILITY FIRST
    </span>

    <h3>
      Built for limited connectivity
    </h3>

    <p>
      Important Sakhi resources should remain easy to
      understand and access even when internet connectivity
      is limited.
    </p>

    <div className="rural-connectivity-points">

      <span>✓ Simple navigation</span>

      <span>✓ Low-data friendly</span>

      <span>✓ Easy-to-understand information</span>

      <span>✓ Downloadable resources</span>

    </div>

  </div>

</div>


{/* COMMUNITY SUPPORT MESSAGE */}

<div className="rural-support-message">

  <div className="rural-support-icon">
    💜
  </div>

  <div>

    <h3>
      Your location should never limit your opportunities.
    </h3>

    <p>
      Sakhi brings career, entrepreneurship, learning and
      support resources closer to women, wherever they live.
    </p>

  </div>

</div>

    </>

)}
  </div>

      </section>

    </div>

  );
}

export default EntrepreneurshipDashboard;