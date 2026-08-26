# 🌸 Sakhi — Women Empowerment Super Platform

> **Empower. Connect. Protect.**

Sakhi is a women-centric digital platform designed to bring **personal safety, career opportunities, entrepreneurship, and knowledge** together in one accessible ecosystem.

The long-term vision of Sakhi is to become a **Women Empowerment Super Platform**, particularly focused on making digital services accessible to women in rural and underserved communities.

---

## 🌷 Vision

Sakhi aims to provide women with a single platform where they can:

* 🛡️ Stay safe during emergencies
* 💼 Discover career and employment opportunities
* 🏪 Build and grow their own businesses
* 📚 Access useful knowledge and educational resources
* 🌾 Access digital services through a rural-friendly, mobile-first experience

The platform is being developed progressively through multiple phases.

---

# 🚀 Current Development Status

### Phase 1 — Safety Centre ✅ COMPLETED

The first major pillar of Sakhi, **Safety**, has been implemented.

Current features include:

* 🚨 Emergency SOS interface
* 👥 Emergency/Trusted Contacts
* ➕ Add emergency contacts
* ✏️ Update emergency contacts
* 🗑️ Delete emergency contacts
* ⭐ Primary emergency contact support
* 📍 Current location sharing
* 🗺️ Google Maps location link generation
* 📱 Native browser sharing support
* 📋 Clipboard fallback for location sharing
* 🚓 Emergency service quick-access numbers
* 📚 Safety resources and safety guidance
* 📱 Responsive/mobile-friendly Safety Centre
* 🔐 Authentication-protected emergency contacts

---

# 🛡️ Safety Centre

The Safety Centre is the currently completed core module of Sakhi.

It provides quick access to important emergency functionality.

### Emergency SOS

The Safety Centre provides an easily accessible emergency SOS interface designed to act as the central entry point for emergency assistance.

### Emergency Services

Quick access is provided for important emergency services:

| Service      | Number |
| ------------ | -----: |
| 🚨 Emergency |    112 |
| 👮 Police    |    100 |
| 🚑 Ambulance |    108 |

The numbers are presented as clickable telephone links for easy access from supported devices.

---

## 👥 Emergency / Trusted Contacts

Users can maintain a list of people they trust for emergency situations.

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

Emergency contacts are associated with the authenticated user.

---

## 📍 Location Sharing

Sakhi includes a location-sharing feature that uses the browser's geolocation capabilities.

The current flow is:

```text
User clicks "Share Location"
             ↓
Browser requests location permission
             ↓
Latitude + Longitude obtained
             ↓
Google Maps location URL generated
             ↓
Browser sharing available?
        ↙              ↘
      YES               NO
       ↓                 ↓
Native Share       Copy link to clipboard
```

If the browser supports the Web Share API, the location can be shared directly.

Otherwise, Sakhi provides a copyable Google Maps link that the user can send to a trusted person.

---

# 📚 Safety Resources

The Safety Centre currently provides basic safety guidance covering areas such as:

### 🏠 Personal Safety

Tips for staying aware of surroundings, keeping a phone accessible, and informing trusted people about whereabouts.

### 🚶‍♀️ While Travelling

Guidance around well-lit routes, emergency contacts, and sharing journeys with trusted people.

### 📱 Emergency Preparedness

Information about keeping important emergency numbers and maintaining updated emergency contacts.

### 🆘 During an Emergency

Basic guidance for moving toward a safe location, contacting emergency services, and alerting trusted people.

---

# 🔐 Authentication

Sakhi includes an authentication system for users.

The current backend supports:

* User registration
* User login
* Authenticated user information
* Protected API routes
* JWT/token-based client authentication

The client stores the authentication token and uses it when accessing protected functionality.

---

# 🗄️ Database

The backend currently uses **PostgreSQL with Prisma ORM**.

The current database contains models for:

### User

Stores user information such as:

* Name
* Email
* Password hash
* Phone
* Role
* Created/updated timestamps

### EmergencyEvent

Stores emergency-related events including:

* User
* Event type
* Status
* Latitude
* Longitude
* Created/updated timestamps

### EmergencyContact

Stores:

* User
* Contact name
* Phone
* Relationship
* Primary-contact status
* Created/updated timestamps

Emergency contacts and emergency events are linked to the corresponding user.

---

# 🏗️ Current Architecture

Sakhi currently follows a separate frontend/backend structure:

```text
sakhi/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Contacts.jsx
│   │   │   ├── SafetyCenter.jsx
│   │   │   └── SafetyCenter.css
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   └── middleware/
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   │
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
* Responsive UI design
* Browser Geolocation API
* Web Share API
* Clipboard API

## Backend

* **Node.js**
* **Express.js**
* **Prisma ORM**
* **PostgreSQL**
* **Zod**
* Authentication middleware
* REST API architecture

---

# 🔗 Current API Functionality

The backend currently contains authentication and emergency-contact functionality.

### Authentication

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Emergency Contacts

```text
POST   /api/contacts
GET    /api/contacts
PUT    /api/contacts/:id
DELETE /api/contacts/:id
```

Protected contact routes require authentication.

---

# 🌾 Long-Term Vision

Sakhi is planned around **four major pillars**.

```text
                 🌸 SAKHI
                    │
       ┌────────────┼────────────┐
       │            │            │
   🛡️ Safety     💼 Career    🏪 Entrepreneurship
       │            │            │
       └────────────┼────────────┘
                    │
                📚 Knowledge
```

### 🛡️ 1. Safety

**Current status: ✅ Implemented**

* SOS
* Emergency contacts
* Location sharing
* Emergency services
* Safety resources

### 💼 2. Career

**Status: 🔜 Planned**

Future functionality may include:

* Job opportunities
* Government jobs
* Private jobs
* Remote work
* Freelancing
* Mentorship
* Skill development

### 🏪 3. Entrepreneurship

**Status: 🔜 Planned**

Future functionality may include:

* Business profiles
* Women's businesses
* Marketplace
* Product listings
* Payments

### 📚 4. Knowledge

**Status: 🔜 Planned**

Future functionality may include:

* Financial literacy
* Government schemes
* Education
* Scholarships
* Digital literacy

---

# 🌐 Rural Accessibility

A major part of Sakhi's long-term vision is making the platform accessible to women who may have limited connectivity or digital literacy.

Planned accessibility features include:

* 🎙️ Voice interaction
* 🌍 Regional language support
* 📶 Low-bandwidth optimization
* 📴 Offline support
* 📱 Mobile-first design

The goal is to make Sakhi useful beyond users with high-speed internet, modern devices, or strong digital literacy.

---

# 🗺️ Development Roadmap

```text
Phase 1
🛡️ Safety Centre
      │
      │ ✅ Completed
      ↓
Phase 2
💼 Career
      │
      ↓
Phase 3
🏪 Entrepreneurship
      │
      ↓
Phase 4
📚 Knowledge
      │
      ↓
Phase 5
🌾 Rural Accessibility
      │
      ├── Voice
      ├── Regional Languages
      ├── Low Bandwidth
      ├── Offline Support
      └── Mobile-first Improvements
```

---

# 🎯 Current Milestone

**Sakhi Phase 1 — Safety Centre**

### Status: ✅ Completed

The current version establishes the foundation of the platform with authentication, database integration, emergency contact management, location sharing, emergency services, and safety resources.

The next development milestone is:

> **Phase 2 — Career**

---

# 🔒 Security Notes

Sensitive configuration should never be committed to the repository.

Environment variables such as:

```text
DATABASE_URL
JWT_SECRET
```

should remain inside local `.env` files and should be excluded through `.gitignore`.

For deployment, production secrets should be stored using the hosting provider's environment-variable/secrets system.

---

# 💡 Project Objective

Sakhi is being developed with the goal of creating more than just a safety application.

The ultimate objective is to build an ecosystem where women can:

> **Stay safe → Learn → Work → Build → Grow**

while ensuring that accessibility remains a fundamental part of the platform.

---

# 🌸 Sakhi

**Empower. Connect. Protect.**

A platform built to help women become **safer, more informed, more independent, and more empowered.**
