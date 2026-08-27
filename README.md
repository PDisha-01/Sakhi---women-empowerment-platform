# 🌸 Sakhi — Women Empowerment Super Platform

> **Empower. Connect. Protect.**

**Sakhi** is a full-stack women empowerment platform that brings **personal safety, career opportunities, freelancing, mentorship, entrepreneurship, and knowledge resources** together in one digital ecosystem.

The platform is designed to help women access practical digital services and opportunities through a **responsive, accessible, and mobile-friendly experience**, with a long-term focus on supporting women in both urban and rural communities.

🌐 **Live Application:**
https://sakhi-women-empowerment.vercel.app/

---

# ✨ About Sakhi

Sakhi was built around a simple idea:

> **A woman should be able to find safety, opportunities, guidance, and support in one place.**

Instead of creating separate applications for emergency support, career discovery, mentorship, freelancing, entrepreneurship, and learning, Sakhi brings these areas together into a unified platform.

The platform combines:

```text
🛡️ Safety
   +
💼 Career
   +
💻 Freelancing
   +
🤝 Mentorship
   +
🏪 Entrepreneurship
   +
📚 Knowledge
        ↓
      🌸 SAKHI
```

---

# 🚀 Project Status

## ✅ COMPLETED & LIVE

Sakhi has been fully developed and deployed as a production-ready full-stack application.

The completed platform includes:

| Module                          | Status      |
| ------------------------------- | ----------- |
| 🔐 Authentication               | ✅ Completed |
| 🛡️ Safety Centre               | ✅ Completed |
| 👥 Emergency / Trusted Contacts | ✅ Completed |
| 📍 Location Sharing             | ✅ Completed |
| 🚨 Emergency Services           | ✅ Completed |
| 📚 Safety Resources             | ✅ Completed |
| 💼 Career                       | ✅ Completed |
| 💻 Freelancing                  | ✅ Completed |
| 🤝 Mentorship                   | ✅ Completed |
| 🏪 Entrepreneurship             | ✅ Completed |
| 📚 Knowledge & Resources        | ✅ Completed |
| 📱 Responsive Interface         | ✅ Completed |
| 🗄️ PostgreSQL Database         | ✅ Completed |
| 🔗 REST API                     | ✅ Completed |
| ☁️ Production Deployment        | ✅ Live      |

---

# 🛡️ Safety Centre

The Safety Centre is one of the core pillars of Sakhi and provides women with quick access to emergency assistance and trusted support.

## 🚨 Emergency SOS

The Safety Centre provides an accessible emergency SOS interface designed as a central entry point for emergency assistance.

## 🚓 Emergency Services

Quick access is provided for important emergency services:

| Service      |  Number |
| ------------ | ------: |
| 🚨 Emergency | **112** |
| 👮 Police    | **100** |
| 🚑 Ambulance | **108** |

The numbers are presented as clickable telephone links for supported devices.

---

# 👥 Emergency / Trusted Contacts

Users can maintain trusted people who can be contacted during emergency situations.

Each contact can contain:

* Name
* Phone number
* Relationship
* Primary-contact status

The system supports:

* Adding contacts
* Viewing contacts
* Updating contacts
* Deleting contacts
* Setting a primary contact

Emergency contacts are associated with the authenticated user through the backend database.

---

# 📍 Location Sharing

Sakhi uses the browser's **Geolocation API** to obtain the user's current location.

The location-sharing flow is:

```text
User clicks "Share Location"
            ↓
Browser requests location permission
            ↓
Latitude + Longitude obtained
            ↓
Google Maps URL generated
            ↓
Browser supports Web Share?
          ↙       ↘
        YES        NO
         ↓          ↓
   Native Share   Copy Link
```

Sakhi uses the browser's **Web Share API** where supported.

If native sharing is unavailable, a Google Maps link can be copied using the **Clipboard API**.

This provides a practical fallback across different devices and browsers.

---

# 📚 Safety Resources

Sakhi provides practical safety guidance covering areas such as:

### 🏠 Personal Safety

Guidance around awareness, communication, staying connected with trusted people, and maintaining access to a phone.

### 🚶‍♀️ Travel Safety

Information about safer routes, trusted contacts, and communicating travel plans.

### 📱 Emergency Preparedness

Guidance around keeping important emergency numbers available and maintaining updated emergency contacts.

### 🆘 Emergency Response

Basic information about moving toward a safer location, contacting emergency services, and alerting trusted people.

---

# 💼 Career

The Career module expands Sakhi beyond safety by helping women discover professional and economic opportunities.

The platform brings career-oriented functionality into a dedicated space where users can explore opportunities and build their professional growth.

Career functionality includes areas such as:

* Job opportunities
* Job discovery
* Career categories
* Location-based opportunities
* Job type information
* Skills-based opportunities
* Freelancing
* Mentorship
* Professional development

---

# 💻 Freelancing

Sakhi also provides access to freelance opportunities for users interested in flexible or independent work.

Freelance opportunities can contain information such as:

* Opportunity title
* Client
* Description
* Category
* Location
* Work type
* Budget
* Skills
* Application URL

This creates an additional path toward income generation and professional independence.

---

# 🤝 Mentorship

The Mentorship module connects users with mentors based on professional areas and expertise.

Mentor profiles can contain:

* Name
* Profile image
* Bio
* Expertise
* Experience
* Industry
* Skills
* Availability
* Rating

The platform also supports:

* Mentorship requests
* Request status
* Mentor-user relationships
* Mentorship sessions
* Session scheduling information
* Meeting links

This creates a structured pathway for users seeking professional guidance.

---

# 🏪 Entrepreneurship

Sakhi includes entrepreneurship-oriented functionality designed to support women interested in building economic independence and growing their businesses.

The entrepreneurship pillar is intended to connect women with business-related opportunities, resources, and support within the same ecosystem as the platform's other empowerment services.

---

# 📚 Knowledge & Resources

Knowledge and resource functionality forms another important pillar of Sakhi.

The platform is designed to provide women with useful information and resources related to areas such as:

* Education
* Financial awareness
* Government resources
* Scholarships
* Digital literacy
* Personal development
* Career growth

The purpose is to make useful information easier to discover from one central platform.

---

# 🔐 Authentication & Security

Sakhi includes a complete authentication system for users.

The backend supports:

* User registration
* User login
* JWT-based authentication
* Authenticated user information
* Protected API routes
* Password hashing using bcrypt
* User roles

Authentication flow:

```text
Register / Login
       ↓
Express API
       ↓
Validation
       ↓
Password hashing / verification
       ↓
JWT generation
       ↓
Authentication token
       ↓
Protected requests
```

Passwords are stored as hashes rather than plain-text values.

Sensitive configuration such as database credentials and JWT secrets is managed through environment variables.

---

# 🗄️ Database

Sakhi uses **PostgreSQL with Prisma ORM**.

The production database is hosted using **Neon PostgreSQL**.

## Database Models

### 👤 User

Stores:

* Name
* Email
* Password hash
* Phone
* Role
* Created/updated timestamps

### 🚨 EmergencyEvent

Stores:

* User
* Event type
* Status
* Latitude
* Longitude
* Created/updated timestamps

### 👥 EmergencyContact

Stores:

* User
* Contact name
* Phone
* Relationship
* Primary-contact status
* Created/updated timestamps

### 💼 Job

Stores:

* Job title
* Company
* Description
* Location
* Job type
* Category
* Salary
* Skills
* Application URL
* Timestamps

### 💻 FreelanceOpportunity

Stores:

* Opportunity title
* Client
* Description
* Category
* Location
* Work type
* Budget
* Skills
* Application URL
* Timestamps

### 🤝 Mentor

Stores:

* Name
* Email
* Profile image
* Bio
* Expertise
* Experience
* Industry
* Skills
* Availability
* Rating
* Timestamps

### 📩 MentorshipRequest

Stores:

* User
* Mentor
* Message
* Request status
* Timestamps

### 📅 MentorshipSession

Stores:

* Mentorship request
* Scheduled time
* Duration
* Meeting URL
* Status
* Timestamps

---

# 🏗️ Architecture

Sakhi follows a separated frontend/backend architecture.

```text
                         🌸 SAKHI
                            │
                ┌───────────┴───────────┐
                │                       │
             CLIENT                  SERVER
                │                       │
        React + Vite               Node.js
                │                       │
              JSX                   Express.js
                │                       │
              CSS                 Controllers
                                      │
                                    Services
                                      │
                                  Middleware
                                      │
                                    Prisma
                                      │
                                      ↓
                              PostgreSQL / Neon
```

The client communicates with the Express backend through REST APIs.

The backend handles:

* Authentication
* Authorization
* Business logic
* Validation
* Database operations
* User-specific functionality

Prisma provides the ORM layer between the backend and PostgreSQL.

---

# 📁 Project Structure

```text
sakhi/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Contacts.jsx
│   │   │   ├── SafetyCenter.jsx
│   │   │   ├── CareerDashboard.jsx
│   │   │   └── ...
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── api/
│   │   └── index.js
│   │
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   └── middleware/
│   │
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   │
│   ├── server.js
│   ├── prisma.config.ts
│   ├── vercel.json
│   └── package.json
│
└── .gitignore
```

---

# 🛠️ Technology Stack

## Frontend

* **React**
* **Vite**
* **JavaScript / JSX**
* **CSS**
* Browser Geolocation API
* Web Share API
* Clipboard API
* Responsive UI design

## Backend

* **Node.js**
* **Express.js**
* REST API architecture
* **JWT**
* **bcrypt**
* **Zod**

## Database

* **PostgreSQL**
* **Prisma ORM**
* **Neon PostgreSQL**

## Deployment

* **Vercel** — Frontend
* **Vercel** — Backend / Serverless API
* **Neon** — Production PostgreSQL

---

# 🔗 API

Sakhi follows a REST-based backend architecture.

## Authentication

```http
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

## Users

```http
GET /api/users/me
```

## Emergency Contacts

```http
POST   /api/contacts
GET    /api/contacts
PUT    /api/contacts/:id
DELETE /api/contacts/:id
```

## Other Platform APIs

The backend also provides API routes supporting:

```text
Safety
Jobs
Freelancing
Mentorship
Entrepreneurship
Knowledge / platform resources
```

Protected resources require authenticated requests where applicable.

---

# 🌐 Live Deployment

## 🌸 Live Application

https://sakhi-women-empowerment.vercel.app/

Sakhi is deployed as a production full-stack application.

```text
Frontend
      ↓
Vercel
      ↓
Express Backend
      ↓
Vercel Serverless
      ↓
Prisma ORM
      ↓
Neon PostgreSQL
```

---

# 📱 Responsive Design

Sakhi is designed to work across:

* Desktop
* Laptop
* Tablet
* Mobile devices

The interface emphasizes:

* Clear navigation
* Accessible actions
* Mobile-friendly layouts
* Simple interaction patterns
* Practical emergency access

This is particularly important for a platform intended to support users with different levels of digital experience.

---

# 🌾 Rural Accessibility Vision

Although the current platform is fully functional, rural and underserved accessibility remains an important long-term design principle of Sakhi.

Potential future improvements include:

* 🎙️ Voice interaction
* 🌍 Regional language support
* 📶 Low-bandwidth optimization
* 📴 Offline capabilities
* 📱 Improved mobile-first experiences
* ♿ Stronger accessibility support

The long-term goal is to make Sakhi useful not only for users with strong digital literacy and high-speed connectivity, but also for women entering the digital ecosystem for the first time.

---

# 🧭 Platform Journey

The completed platform can be viewed as a women's empowerment journey:

```text
             🌸 SAKHI
                │
        ┌───────┼────────┐
        │       │        │
     Safety   Career   Growth
        │       │        │
        │       ├── Jobs
        │       ├── Freelancing
        │       └── Mentorship
        │
        ├── Emergency SOS
        ├── Trusted Contacts
        ├── Location Sharing
        └── Safety Resources

                ↓

        🏪 Entrepreneurship
                +
          📚 Knowledge
                ↓
        🌱 Independence
```

---

# 💡 Why Sakhi?

Sakhi was designed to go beyond being a conventional safety application.

The platform combines **personal safety with economic and professional empowerment**.

Instead of focusing on only one problem, Sakhi brings multiple aspects of women's digital empowerment into one ecosystem.

The central idea is:

```text
🛡️ Stay Safe
     ↓
📚 Learn
     ↓
💼 Work
     ↓
💻 Freelance
     ↓
🤝 Connect
     ↓
🏪 Build
     ↓
🌱 Grow
```

---

# 🎯 Project Objective

The objective of Sakhi is to create an accessible digital ecosystem where women can find:

**Safety.
Opportunities.
Knowledge.
Guidance.
Support.
Independence.**

The project combines full-stack web development with real-world social impact to create a platform designed around practical women's empowerment.

---

# 🔒 Security Notes

Sensitive credentials should never be committed to GitHub.

Environment variables such as:

```text
DATABASE_URL
JWT_SECRET
```

must remain outside the source code.

For local development, use a `.env` file.

For production deployment, store sensitive variables using the hosting provider's environment-variable system.

Never commit secrets, passwords, database credentials, or API keys to the repository.

---

# 🚀 Running the Project Locally

## Clone the repository

```bash
git clone https://github.com/PDisha-01/Sakhi---women-empowerment-platform.git

cd Sakhi---women-empowerment-platform
```

## Frontend

```bash
cd client
npm install
npm run dev
```

## Backend

Open another terminal:

```bash
cd server
npm install
npm start
```

## Prisma

Generate Prisma Client:

```bash
npx prisma generate
```

For development database synchronization:

```bash
npx prisma db push
```

Make sure the required environment variables are configured locally.

---

# 🌸 Final Outcome

Sakhi evolved from a women-safety concept into a complete full-stack **Women Empowerment Super Platform**.

It combines:

```text
React
   +
Node.js
   +
Express
   +
Prisma
   +
PostgreSQL
   +
JWT Authentication
   +
REST APIs
   +
Vercel
   +
Neon
```

to provide a unified platform for safety, opportunity, connection, and empowerment.

---

# 🌸 Sakhi

> **Empower. Connect. Protect.**

**A digital ecosystem built to help women become safer, more informed, more connected, and more independent.**
