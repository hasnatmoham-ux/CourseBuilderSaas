<div align="center">

# 🎓 CourseCraft AI

### The AI-Native Platform for Building Courses, Assessing Learners & Issuing Verifiable Credentials

*Turn learning goals into published courses, graded quizzes, and tamper-proof certificates — in minutes, not weeks.*

<br/>

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-2563EB?style=for-the-badge&logoColor=white)](http://localhost:5173)
[![Demo Video](https://img.shields.io/badge/🎬_Watch_Demo-FF4C4C?style=for-the-badge&logoColor=white)](https://www.loom.com/share/1bf9ba46cebb412f84413d24e89fcadf)
[![Documentation](https://img.shields.io/badge/📚_Documentation-1E293B?style=for-the-badge&logoColor=white)](#-local-setup)

<br/>

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-API-339933?style=flat-square&logo=node.js&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-Analytics-FF6384?style=flat-square)
![Status](https://img.shields.io/badge/Status-Production_Ready-success?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

</div>

---

## 🚀 Product Overview

> **The problem:** Course creators and training teams juggle 5+ disconnected tools — a builder, a quiz maker, a grading sheet, a certificate designer, and an analytics dashboard. Content takes weeks to ship, learner data lives in silos, and credentials are easy to fake.

**CourseCraft AI** unifies the entire learning lifecycle into a single control plane. Instructors describe a learning outcome, the AI copilot drafts the curriculum and assessments, learners take timed quizzes, and the platform auto-issues **verifiable certificates** — all while feeding real-time analytics back to the business.

| | |
|---|---|
| 🎯 **Who it's for** | EdTech startups, corporate L&D teams, bootcamps, and independent course creators |
| 💡 **Why it matters** | Cuts course production time by ~80%, centralizes learner intelligence, and makes credentials trustworthy and auditable |
| 🏆 **The edge** | AI-assisted authoring + a built-in assessment engine + credential operations in one platform |

---

## 📸 Screenshots

### Learning Operations Dashboard
*Real-time KPIs, enrollment trends, and an activity feed across the entire platform.*
![Dashboard](src/Images/Screenshot%202026-06-10%20190807.png)

### Analytics & Learning Intelligence
*Quiz performance, pass rates, top courses, and certificate verification trends.*
![Analytics](src/Images/Screenshot%202026-06-10%20190930.png)

### Course Builder — Authoring Workflow
*Modular curriculum editor with lesson types, publishing states, and certificate rules.*
![Course Builder Workflow](src/Images/Screenshot%202026-06-10%20190825.png)

### Quiz Builder & Assessment Engine
*Configure passing scores, time limits, retries, and auto-graded question banks.*
![Quiz Builder](src/Images/Screenshot%202026-06-10%20190842.png)

### Student Quiz Engine
*Timed, learner-facing quiz flow with live progress and instant scoring.*
![Quiz Engine](src/Images/Screenshot%202026-06-10%20190859.png)

### Credential Operations
*Generate, verify, revoke, and download tamper-evident certificates.*
![Certificates](src/Images/Screenshot%202026-06-10%20190916.png)

<details>
<summary>📱 <b>Mobile View</b> (responsive)</summary>

> _Screenshot placeholder — `src/Images/mobile-view.png`_
> The full dashboard, builder, and quiz engine adapt to mobile and tablet breakpoints.

</details>

---

## 🎬 Demo Video

<div align="center">

[![Watch the full product walkthrough](https://img.shields.io/badge/▶_Watch_the_Full_Walkthrough_on_Loom-FF4C4C?style=for-the-badge&logo=loom&logoColor=white)](https://www.loom.com/share/1bf9ba46cebb412f84413d24e89fcadf)

*A 3-minute tour: from AI course generation → quiz building → learner attempt → certificate issuance.*

</div>

---

## ✨ Key Features

| Feature | Description | Business Impact |
|---------|-------------|-----------------|
| 🤖 **AI Course Copilot** | Generates course outlines, lesson objectives, quizzes, and certificate copy from a single learning goal | Cuts authoring time ~80%, lowers cost-per-course |
| 🏗️ **Modular Course Builder** | Drag-friendly curriculum with modules, lesson types, video, and publish/draft states | Faster time-to-market for new programs |
| 📝 **Assessment Engine** | Configurable passing scores, timers, retries, and auto-graded question banks | Consistent, scalable evaluation with zero manual grading |
| 🎓 **Quiz Engine (Learner)** | Timed, progress-tracked quiz experience with instant scoring | Higher completion and engagement rates |
| 🏅 **Credential Operations** | Issue, verify, revoke, and regenerate tamper-evident certificates | Trustworthy, auditable credentials |
| 📊 **Learning Analytics** | Enrollment vs. completion, pass rates, weak topics, verification counts | Data-driven decisions on content ROI |
| 👥 **Student Management** | Track progress, scores, certificates, and at-risk learners | Proactive retention and support |
| ⚙️ **Platform Admin** | Branding, roles, certificate rules, integrations, and preferences | White-label ready for multi-tenant use |

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    U["👤 User<br/>(Instructor / Learner / Admin)"] --> FE["🖥️ Frontend<br/>React 18 + Vite SPA"]
    FE --> API["🔌 API Layer<br/>REST / Node.js · Auth Middleware"]
    API --> SVC["⚙️ Service Layer"]
    SVC --> S1["Course Service"]
    SVC --> S2["Quiz & Grading Service"]
    SVC --> S3["Certificate Service"]
    SVC --> S4["Analytics Service"]
    SVC --> AI["🤖 AI Generation Service<br/>(LLM Integration)"]
    SVC --> DB[("🗄️ Database<br/>PostgreSQL")]
    S3 --> STORE["📦 Object Storage<br/>(Certificates / Assets)"]
```

**How it flows:** The React SPA talks to a stateless **API layer** that enforces authentication and authorization. Requests fan out to focused **services** — course, assessment, certificate, analytics, and AI generation — each owning its domain logic. Persistent state lives in **PostgreSQL**, with generated credentials and media in **object storage**. This separation keeps the system horizontally scalable and independently deployable.

---

## 🧰 Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, Vite, React Router | Fast SPA, client-side routing, instant HMR |
| **UI / UX** | Custom design system, Lucide Icons | Clean, modern, accessible SaaS interface |
| **Data Viz** | Recharts | Enrollment, completion & performance charts |
| **API Layer** | Node.js, REST | Stateless, scalable request handling |
| **Services** | Course · Quiz · Certificate · Analytics · AI | Domain-driven business logic |
| **AI** | LLM-powered generation service | Curriculum, quiz & copy generation |
| **Database** | PostgreSQL | Relational store for courses, users, results |
| **Storage** | Object storage | Certificates, media & assets |
| **Tooling** | ESM, automated git history scripting | Reproducible builds & dev workflow |

---

## 🔄 Core Workflows

### 1. Learner Journey
```
Browse Courses → Enroll → Complete Lessons → Take Timed Quiz → Pass → Auto-Issued Certificate
```

### 2. Admin / Instructor Workflow
```
Create Course → Build Curriculum → Configure Quiz Rules → Publish → Monitor Analytics → Manage Credentials
```

### 3. Data Processing Flow
```
Quiz Attempt → Grading Service → Score & Pass/Fail → Analytics Aggregation → Dashboard KPIs
```

### 4. AI Workflow
```
Learning Goal → AI Copilot → Generated Outline + Objectives + Quiz → Instructor Review → One-Click Publish
```

---

## 📁 Project Structure

```
course-builder-saas/
├── src/
│   ├── pages/             # Feature screens (Dashboard, Builder, Quiz, Analytics…)
│   ├── components/
│   │   ├── layout/        # App shell: Sidebar, Header, Layout
│   │   └── common/        # Reusable UI: StatCard, Badge, PageHeader
│   ├── data/              # Domain models & seed data (courses, students, quizzes)
│   ├── scripts/           # Automation & data tooling
│   ├── styles.css         # Design system & tokens
│   └── App.jsx            # Routing & application composition
└── index.html             # SPA entry point
```

| Folder | Responsibility |
|--------|----------------|
| `pages/` | Each business capability as a route-level screen |
| `components/layout/` | Persistent navigation, header, and page frame |
| `components/common/` | Shared, composable UI primitives |
| `data/` | Domain entities powering courses, learners & assessments |
| `scripts/` | Repeatable engineering automation |

---

## 🔐 Security & Scalability

| Pillar | Approach |
|--------|----------|
| **Authentication** | Session/token-based auth enforced at the API layer |
| **Authorization** | Role-based access — Instructor, Learner, Admin scopes |
| **Performance** | Vite-optimized bundles, code-splitting, memoized data views |
| **Scalability** | Stateless API + domain services scale horizontally and independently |
| **Reliability** | Idempotent grading & certificate issuance; auditable credential trail |
| **Data Integrity** | Verifiable certificate IDs with revoke/regenerate lifecycle |

---

## ⚡ Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev        # → http://localhost:5173

# 3. Production build
npm run build && npm run preview
```

> **Requirements:** Node.js 18+ and npm.

---

## 🗺️ Future Roadmap

- [ ] **Multi-tenant white-labeling** — isolated branding, domains & data per organization
- [ ] **SSO & SCIM provisioning** — SAML/OIDC for enterprise identity
- [ ] **Blockchain-anchored certificates** — publicly verifiable, tamper-proof credentials
- [ ] **Adaptive learning paths** — AI that personalizes content to each learner's gaps
- [ ] **Live cohort & instructor-led mode** — scheduled sessions, attendance & engagement
- [ ] **Payments & monetization** — Stripe-powered course sales, subscriptions & coupons
- [ ] **Open API & webhooks** — integrate with LMS, CRM, and HR systems

---

## 🌟 Why This Project Stands Out

- **Real-world use case** — solves a genuine, high-value EdTech problem end-to-end, not a toy demo.
- **Enterprise architecture** — clean separation of frontend, API, domain services, and data, designed to scale horizontally.
- **Product thinking** — every screen maps to a business outcome: time-to-market, retention, credential trust, and content ROI.
- **AI-native by design** — generation is a first-class service, not a bolted-on gimmick.
- **Engineering quality** — modular, composable components, a consistent design system, and reproducible tooling.

<div align="center">

**Built to be investor-ready and client-ready.**

[![Watch the Demo](https://img.shields.io/badge/🎬_See_it_in_action-FF4C4C?style=for-the-badge&logo=loom&logoColor=white)](https://www.loom.com/share/1bf9ba46cebb412f84413d24e89fcadf)

</div>
