# Openroot Systems

> **Smart Systems for Smart People**  
> Training · Software Solutions · Digital Innovation

[![Website](https://img.shields.io/badge/Website-openrootsystems.in-brightgreen?style=flat-square)](https://openrootsystems.in)
[![Stack](https://img.shields.io/badge/Stack-React%20%2B%20TypeScript%20%2B%20Vite-blue?style=flat-square)]()
[![Backend](https://img.shields.io/badge/Backend-Node%20%2B%20Express%20%2B%20Razorpay-purple?style=flat-square)]()
[![Tests](https://img.shields.io/badge/Testing-Vitest-yellow?style=flat-square)]()
[![Status](https://img.shields.io/badge/Status-Production-success?style=flat-square)]()

---

## What is Openroot Systems?

Openroot Systems is an independent digital product brand owned and operated by **Openroot Systems**, an MSME-registered business. The Openroot Systems platform provides software, learning programs and free productivity tools.

Openroot Systems is the registered business entity; Openroot Systems is the customer-facing product and platform brand. Official Udyam registration details are listed on the [business information page](https://openrootsystems.in/openroot-systems).

**Mission:**
> Empower students, startups, and small businesses through modern software, automation, and practical digital education.

**Core Philosophy:**
- Engineering-first mindset
- Performance, scalability, and maintainability
- Design consistency and professional UI standards
- Real-world usability over theory
- Secure payment workflows and production-ready deployment patterns

---

## Live Products

| Product | Category | Description |
|---|---|---|
| [Travel Expense Manager](https://openrootsystems.in/software/travel-expense-manager) | Finance Utility | Track group travel expenses and auto-calculate who owes whom |
| [NewsLetter](https://openrootsystems.in/software/newsletter) | Resource Platform | Curated tools, websites and job updates for students |
| [Nior AI by Openroot Systems](https://openroot-time-ai-module.web.app/) | Independent AI Product | AI-powered assistant for financial insights and decision support |
| [Openroot Training](https://openrootsystems.in/softwares/openroot-training) | Education Platform | Training in prompt engineering, financial literacy and productivity |
| [YT Video Downloader](https://openrootsystems.in/software/coevas-terminal) | Media Utility | Download video/audio from YouTube, Instagram, Facebook, Threads |
| [Makaut GPA Calculator](https://openrootsystems.in/software/makaut-grade-pro) | Education Platform | GPA and percentage calculator for MAKAUT students |
| [Openroot G Drive Automation System](https://chromewebstore.google.com/detail/openroot-gdrive-automatio/pndbnlfhpjinfneglecnpgijhcaffdng) | Independent Chrome Extension | Google Drive file organization and renaming |

---

## Technology Stack

### Frontend
- **React 19** with **TypeScript** — component-driven architecture
- **Vite** — fast build tooling and HMR
- **Modular CSS + plain CSS** — scoped and global styles side by side
- **Framer Motion** — page transitions and entrance animations
- **Lottie (JSON animations)** — login, success, error micro-animations

### State & Data
- **Zustand** — lightweight global state management
- **React Context** — theme (dark/light) and back-to-top state
- **Externalized data layer** — `softwareList.ts`, `softwareContent.ts`, `aboutdata.tsx`

### Auth & Payments
- **Firebase Authentication** — Google, GitHub, Facebook OAuth
- **Razorpay Checkout** — course payment flow with order creation and signature verification
- **Node + Express backend** — API layer for secure payment processing
- Secure routing with protected views and session management

### Media & SEO
- **Cloudinary CDN** — video hosting with proper streaming headers
- **React Helmet Async** — dynamic meta tags, Open Graph, Twitter Cards
- **sitemap.xml + robots.txt** — search engine optimized out of the box

### Testing
- **Vitest** — unit and component testing
- `setupTests.ts` configured for the test environment

### Tooling
- Git + GitHub for version control
- ESLint + strict TypeScript for code quality
- Optimized Vite production build pipeline

---

## Payment Architecture

Openroot Training uses a split deployment model for secure transactions:

```text
Frontend (Firebase Hosting)
        ↓
POST /create-order
        ↓
Backend (Render Web Service)
        ↓
Razorpay Checkout
        ↓
POST /verify-payment
        ↓
Backend confirms signature
```

### Why this setup?
- The Razorpay **key secret stays on the backend**
- The frontend only uses the public **key ID**
- Payment order creation and signature verification remain server-side
- The site stays fast, secure, and easy to maintain

---

## Razorpay API Flow

### Backend endpoints
- `POST /create-order` — creates a Razorpay order
- `POST /verify-payment` — verifies Razorpay signature after checkout
- `GET /` — health/status response
- `GET /healthz` — health check for uptime monitoring

### Frontend environment variables
- `VITE_API_URL` — Render backend base URL
- `VITE_RAZORPAY_KEY_ID` — Razorpay public key ID used by the browser checkout

### Backend environment variables
- `RAZORPAY_KEY_ID` — Razorpay key ID for server usage
- `RAZORPAY_KEY_SECRET` — Razorpay secret key for server-side signing/verification
- `PORT` — provided by Render at runtime or used locally as fallback

> Never put `RAZORPAY_KEY_SECRET` inside the frontend. It must remain server-side only.

---

## Openroot Training Course Flow

The protected `/openroot-training` area has a shared course list and separate, directly addressable pages for each enrollment step. Course pages are lazy-loaded and use a shared flow shell with a back link and a three-step progress indicator.

| Page | Route | Purpose |
|---|---|---|
| Course list | `/openroot-training` | Lottie course cards and the invitation-only enrollment notice |
| Course overview | `/openroot-training/courses/:courseSlug` | Course duration, highlights, fee, and enrollment link |
| Enrollment | `/openroot-training/courses/:courseSlug/enroll` | Student details and Razorpay checkout popup |
| Payment receipt | `/openroot-training/courses/:courseSlug/payment-success` | Verified payment receipt, PDF download, and WhatsApp sharing |

The `:courseSlug` value includes the `-details` suffix. Current examples are `investing-finance-details` and `prompt-engineering-details`.

Checkout remains on the enrollment route. The browser opens Razorpay after the form validates; the frontend creates an order and verifies the returned payment with the backend. On success, a receipt record is saved to session storage under `openrootSystems:payment:<courseId>` before navigating to the payment-success route. This allows the receipt page to survive refreshes in the same browser session. The record includes the student and payment identifiers and the order amount converted from paise to rupees. Older records without a stored amount use the course fee as a fallback.

Receipt PDFs are generated on demand with a dynamic `jspdf` import. The existing dark logo asset is used against the white PDF page, and image assets are decoded and converted to PNG before embedding. If either logo cannot be loaded or converted, the PDF is still generated without it. PDF errors are shown inline on the success page, with the full error logged to the console.

Course metadata and route helpers live in `src/pages/openrootSystemsClasses/courses/data/courseData.ts`. Razorpay behavior, session receipt storage, and PDF generation live in the course flow hook and library files. The notice and course card load their own CSS; the flow pages use `OCStyle/OCCourseFlow.css` for shared page and receipt styling.

---

## Project Structure

```
openrootSystems-web/
├── public/
│   ├── assets/                 # Static images (avif, png, svg)
│   ├── favicon.ico
│   ├── robots.txt              # SEO crawler config
│   └── sitemap.xml             # Search engine sitemap
│
├── server/
│   ├── index.js                # Razorpay + Express backend
│   ├── package.json            # Backend dependencies and scripts
│   └── .env.example            # .env is in root .gitignore
│
└── src/
    ├── components/
    │   ├── about/              # WhatWeOffer, WhoWeAre, WhyWeImportant
    │   ├── styles/             # Component-scoped CSS files
    │   ├── ThemeToggle/        # Dark/light mode toggle component
    │   ├── Navbar.tsx
    │   ├── Header.tsx
    │   ├── Footer.tsx
    │   ├── LoginModal.tsx
    │   ├── CertificateModal.tsx
    │   ├── FaqModal.tsx
    │   └── Advertisement.tsx
    ├── context/
    │   ├── ThemeContext.tsx    # Global dark/light theme
    │   └── BackToTop.tsx       # Scroll-to-top context
    ├── data/
    │   ├── softwareList.ts     # All product metadata and Cloudinary video URLs
    │   ├── softwareContent.ts   # Detailed content per product (overview, features)
    │   └── aboutdata.tsx       # Company info and about page content
    ├── hooks/
    │   └── useInView.ts        # Intersection Observer for scroll animations
    ├── lib/
    │   └── firebase.ts         # Firebase app initialization and auth config
    ├── motion/
    │   ├── variants.ts         # Shared Framer Motion animation variants
    │   └── useCarousel.ts      # Carousel motion hook
    ├── pages/
    │   ├── SoftwareHub.tsx     # Software listing page
    │   ├── SoftwarePage.tsx    # Individual product page with video player
    │   ├── SoftwareSolutions.tsx
    │   └── openrootSystemsClasses/
    │       ├── OCHome.tsx          # Openroot Training home and course list
    │       ├── OCLayout.tsx        # Shared route outlet
    │       ├── OCStyle/            # Classes, banner, and course-flow styles
    │       └── courses/
    │           ├── data/           # Course metadata and route helpers
    │           ├── hooks/          # Lottie loading and Razorpay checkout
    │           ├── lib/            # Session receipt storage and PDF generation
    │           ├── components/     # Cards, notice, flow shell, and receipt
    │           ├── CourseDetailsPage.tsx
    │           ├── CourseEnrollPage.tsx
    │           └── CoursePaymentSuccessPage.tsx
    ├── types/
    │   ├── software.ts         # Software and SoftwareContent interfaces
    │   └── types.ts            # Shared TypeScript types
    ├── App.tsx
    ├── main.tsx
    └── index.css
```

---

## Getting Started

Development Workflow
git status -> npm run build -> git add . -> git commit -m "your message" -> 
git push origin main -> firebase deploy --only hosting


### Frontend

```bash
# Clone the repository
git clone https://github.com/COMEONSOM/openroot-web.git
cd openroot-web

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm run test

# Build for production
npm run build
```

### Backend

```bash
cd server
npm install
npm start
```

### Image Compression

```bash
npm install sharp fast-glob      # one-time setup
npm run compress                 # run whenever you need compression
```

---

## Environment Variables

### Frontend `.env` file

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
VITE_API_URL=
VITE_RAZORPAY_KEY_ID=

VITE_ADMIN_ALLOWED_EMAILS=
VITE_ADMIN_PASSWORD=
```

### Backend `.env` file

Create a `.env` file inside `server/`:

```env
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
PORT=5000
```

> Never commit either `.env` file. Keep them out of Git using `.gitignore`.

---

## Deployment

### Frontend
- **Firebase Hosting** for the React + Vite frontend
- Builds are generated with `npm run build`
- The frontend reads backend URL from `VITE_API_URL`

### Backend
- **Render Web Service** for the Razorpay API
- Render service root directory: `server`
- Build command: `npm install`
- Start command: `npm start`

---
### SHOW stats command --- start stats.html

## Engineering Standards

- Clean code and refactoring discipline — no dead code shipped
- DRY principles throughout — shared variants, hooks, and data layers
- Modular CSS architecture — scoped styles prevent leakage
- Lottie animations for feedback states — login, success, failure
- Performance-first — AVIF images, Cloudinary CDN, lazy loading
- Accessibility-first — ARIA labels, semantic HTML, keyboard navigation
- SEO-ready — React Helmet, Open Graph, sitemap, robots.txt
- Secure payments — key secret isolated in the backend
- Production-ready UI polish — no rough edges shipped

---

## What Recruiters Should Know

Evaluating this codebase demonstrates:

- **UI Engineering** — Lottie animations, Framer Motion, micro-interactions, responsive layouts
- **Architecture thinking** — modular, scalable, maintainable systems with clear separation of concerns
- **Production discipline** — SEO, accessibility, performance, error handling, protected routing
- **Security awareness** — server-side payment verification and secret management
- **Full product ownership** — from design system to deployment pipeline
- **Real world problem solving** — tools that solve actual user problems

---

## Collaboration & Careers

We welcome:
- Full-stack engineers
- UI / frontend engineers
- Automation specialists
- Product designers
- Interns passionate about real-world engineering

Collaboration is driven by **quality, ownership, and continuous learning.**

---

## Contact

**Brand:** Openroot Systems
**Website:** [openrootsystems.in](https://openrootsystems.in)
**Email:** [connect.openroot@gmail.com](mailto:connect.openroot@gmail.com)

---

> Built with passion by the Openroot Systems Founding Team.
