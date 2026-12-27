<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/assets/company-wordmark-white-nobg.png" />
    <source media="(prefers-color-scheme: light)" srcset="public/assets/company-wordmark-dark-nobg.png" />
    <img alt="Openroot Systems" src="public/assets/company-wordmark-dark-nobg.png" width="300" />
  </picture>

  <p><strong>Smart Systems for Smart People</strong> — Software Products, Practical Training &amp; Digital Productivity Tools</p>

  <p>
    <a href="https://openrootsystems.in"><img src="https://img.shields.io/badge/Website-openrootsystems.in-0a0a0a?style=flat-square" alt="Website" /></a>
    <img src="https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white" alt="Express" />
    <a href="https://github.com/COMEONSOM/openroot-web/releases"><img src="https://img.shields.io/github/v/release/COMEONSOM/openroot-web?style=flat-square&label=Coevas%20Release" alt="Latest Release" /></a>
  </p>
</div>

---

## Table of Contents

- [About Openroot Systems](#about-openroot-systems)
- [Software Catalogue](#software-catalogue)
- [Media Downloader & Release Distribution](#media-downloader--release-distribution)
- [Architecture Overview](#architecture-overview)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation & Quick Start](#installation--quick-start)
- [Usage & Product Access](#usage--product-access)
- [Contributing](#contributing)
- [Security, Support & License](#security-support--license)

---

## About Openroot Systems

**Openroot Systems** (`openroot-web`) is the official web platform for **Openroot Systems**, an MSME-registered technology business based in West Bengal, India (`UDYAM-WB-14-0263034`).

The platform brings together free productivity utilities, student academic tools, practical online training programs with verified payment receipts, desktop software distribution, and custom B2B software services under one unified React + TypeScript application.

### What Visitors & Developers Can Explore

- **Software Hub (`/softwares`):** Discover, preview, and launch all Openroot Systems tools and utilities.
- **Practical Utilities:** Group travel expense splitting with vector PDF receipts, MAKAUT GPA-to-percentage conversion, curated job/academic resources, and certificate verification.
- **Openroot Training (`/openroot-training`):** Structured courses in Prompt Engineering and Investing & Finance with Razorpay checkout and instant PDF enrollment passes.
- **Desktop & Browser Extensions:** Dynamic GitHub Releases distribution for **Media Downloader (Coevas Terminal)** and guided setup for **Google Drive Automation**.

---

## Software Catalogue

| Product | Category | Platform | Description | Details Route |
|---|---|---|---|---|
| **Media Downloader** *(Coevas Terminal)* | Media Utility | Windows (Electron) + Web Portal | Download video and audio from YouTube, Instagram, Facebook, and Threads via the Coevas Panel engine. | [`/softwares/coevas-terminal`](https://openrootsystems.in/softwares/coevas-terminal) |
| **Travel Expense Manager** | Finance Utility | Web + Android (APK) | Track group trip expenses, split costs equally or manually, compute minimal settlements, and export vector PDF receipts. | [`/softwares/travel-expense-manager`](https://openrootsystems.in/softwares/travel-expense-manager) |
| **Oblique AI** | AI Tool | Web (External App) | Financial assistant featuring specialized engines: Midas (gold pricing), Trade (stock averaging), Wealth (projections), and Debt Decoder (EMI/loans). | [`/softwares/oblique-ai`](https://openrootsystems.in/softwares/oblique-ai) |
| **Openroot Training** | Education Platform | Web | Practical courses in Prompt Engineering and Investing & Finance with Razorpay checkout and PDF receipts. | [`/softwares/openroot-training`](https://openrootsystems.in/softwares/openroot-training) |
| **Makaut Grade Pro** | Education Platform | Web | Official-formula SGPA, YGPA, DGPA, CGPA, and semester-wise percentage calculator for MAKAUT (WBUT) students. | [`/softwares/makaut-grade-pro`](https://openrootsystems.in/softwares/makaut-grade-pro) |
| **NewsLetter** | Resource Platform | Web | Curated portal of Central/State/PSU job updates, ITI/Diploma/UG-PG links, investment tools, and productivity sites. | [`/softwares/newsletter`](https://openrootsystems.in/softwares/newsletter) |
| **Google Drive Automation** | Automation Utility | Chrome Extension | One-click bulk file renaming and organization inside Google Drive. | [`/softwares/gdrive-web-extension`](https://openrootsystems.in/softwares/gdrive-web-extension) |

### Additional Public Modules

- **Certificate Verification (`/certificate-verification`):** Public lookup for Openroot Systems course certificates by Certificate ID or QR parameter (`?cert=`).
- **Software Solutions (`/software-solutions`):** Custom web, desktop, and automation development services for MSMEs and organizations.
- **Business & Founder Profiles (`/openroot-systems`, `/founder`):** Corporate registration details and founder portfolio.

<details>
<summary>Visual Preview: Google Drive Automation Setup Flow (from <code>public/assets-gdrive/</code>)</summary>
<br />
<table>
  <tr>
    <td align="center"><img src="public/assets-gdrive/step-01.png" alt="Step 1: Chrome Web Store" width="240" /><br /><sub>1. Open Chrome Web Store</sub></td>
    <td align="center"><img src="public/assets-gdrive/step-02.png" alt="Step 2: Pin Extension" width="240" /><br /><sub>2. Pin to Toolbar</sub></td>
    <td align="center"><img src="public/assets-gdrive/step-03.png" alt="Step 3: Ready to Use" width="240" /><br /><sub>3. Ready to Use</sub></td>
  </tr>
</table>
</details>

---

## Media Downloader & Release Distribution

**Media Downloader** (distributed as **Coevas Terminal**) is a Windows desktop application powered by the **Coevas Panel** processing system.

- **Dynamic Latest Windows Download (`/softwares/coevas-terminal`):** The Software Details page queries the public GitHub Releases API for `COMEONSOM/openroot-web`, filters published non-draft/non-prerelease builds, sorts by semantic version, and binds the **Download for Windows** button directly to the latest `.exe` installer asset.
- **Release Archive (`/coevas-terminal`):** Authenticated users can view the latest release notes alongside all previous builds for compatibility.
- **Direct Releases Page:** [GitHub Releases](https://github.com/COMEONSOM/openroot-web/releases).

---

## Architecture Overview

The web frontend is a React 19 SPA hosted on Firebase Hosting (with `404.html` and automatic `sitemap.xml` generation), paired with an Express backend (`server/index.js`) for server-side Razorpay order creation and HMAC-SHA256 payment signature verification. Firebase Auth and Analytics are dynamically lazy-loaded off the initial landing-page critical path, and `vite.config.ts` splits `react-vendor` and `firebase` into dedicated cacheable chunks.

```mermaid
flowchart LR
  User["Browser Client"] --> Hosting["Firebase Hosting (dist/)"]
  Hosting --> App["React 19 + Vite SPA"]
  App <--> Auth["Firebase Authentication<br/>(Google, Facebook, GitHub)"]
  App --> GH["GitHub Releases API<br/>(Coevas Terminal Builds)"]
  App --> Storage["Browser Storage<br/>(Trips, Receipts, Theme)"]
  App --> API["Express Payment Server<br/>(server/index.js)"]
  API <--> Razorpay["Razorpay Orders &<br/>Signature Verification"]
```

---

## Technology Stack

### Frontend
- **Framework & Language:** React 19, TypeScript (strict mode), React Router DOM 7, React Helmet Async
- **Build & Styling:** Vite 6 (SWC), Tailwind CSS 4, CSS Modules & scoped stylesheets, FontAwesome, Lucide React
- **Motion & 3D:** Framer Motion, GSAP, Lottie (`lottie-react`), Three.js (`@react-three/fiber`, `@react-three/drei`, `cannon-es`), tsParticles, Lenis
- **Utilities:** `jsPDF` & `jspdf-autotable` (vector PDF receipts), `chart.js` / `react-chartjs-2`, `react-speech-recognition`

### Backend (`server/`)
- **Runtime & Framework:** Node.js, Express 5, CORS, `dotenv`, `body-parser`
- **Payments:** `razorpay` SDK + Node `crypto` (HMAC-SHA256 signature verification)

### Testing, Quality & Tooling
- **Testing:** Vitest 4, React Testing Library, `@testing-library/jest-dom`, `jsdom`
- **Linting & Assets:** ESLint 9, `typescript-eslint`, `sharp` & `fast-glob` (AVIF image compression), `rollup-plugin-visualizer`

### Hosting & External Services
- **Hosting & Auth:** Firebase Hosting, Firebase Authentication, Firebase Analytics
- **Distribution & Media:** GitHub Releases, Cloudinary CDN, Chrome Web Store

---

## Project Structure

```text
openroot-web/
├── public/                 # Static assets, branding logos, Lottie JSONs, 404.html, robots.txt, sitemap.xml
├── scripts/                # Sitemap generator, AVIF image compression (sharp), and maintenance toggles
├── server/                 # Express backend for Razorpay order creation & verification
│   ├── index.js
│   ├── package.json
│   └── .env.example
├── src/
│   ├── components/         # Header, Navbar, LoginModal, AdminLogin, CertificateVerification, Footer
│   ├── config/             # Site maintenance flag, brand identity, and asset paths
│   ├── context/            # ThemeContext (light/dark/system), ScrollToTop, BackToTop
│   ├── data/               # Software catalogue metadata (softwareList.ts, softwareContent.ts)
│   ├── hooks/              # Vector PDF exporter (exportPdf.ts) and useInView hook
│   ├── lib/                # Admin session helper, Firebase init, deferred analytics, Coevas releases, migration
│   ├── motion/             # Framer Motion variants and carousel hook
│   ├── pages/              # Product pages, legal pages, and Openroot Training course flow
│   └── types/              # TypeScript interfaces
├── .env.example            # Frontend environment variable template
├── firebase.json           # Firebase Hosting headers, redirects, and SPA rewrites
├── package.json            # Frontend dependencies and npm scripts
└── vitest.config.ts        # Vitest configuration
```

---

## Installation & Quick Start

### Prerequisites
- **Node.js** (LTS recommended) and **npm**
- A **Firebase** project (for Authentication / Hosting)
- **Razorpay** API credentials (optional; required only for testing Openroot Training payments)

### 1. Clone & Install

```bash
git clone https://github.com/COMEONSOM/openroot-web.git
cd openroot-web
npm install
```

To run the payment backend locally:

```bash
cd server
npm install
cd ..
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` in the repository root and supply your own values:

```env
VITE_FIREBASE_API_KEY=<YOUR_FIREBASE_API_KEY>
VITE_FIREBASE_AUTH_DOMAIN=<YOUR_FIREBASE_AUTH_DOMAIN>
VITE_FIREBASE_PROJECT_ID=<YOUR_FIREBASE_PROJECT_ID>
VITE_FIREBASE_STORAGE_BUCKET=<YOUR_FIREBASE_STORAGE_BUCKET>
VITE_FIREBASE_MESSAGING_SENDER_ID=<YOUR_FIREBASE_MESSAGING_SENDER_ID>
VITE_FIREBASE_APP_ID=<YOUR_FIREBASE_APP_ID>
VITE_FIREBASE_MEASUREMENT_ID=<YOUR_FIREBASE_MEASUREMENT_ID>
VITE_API_URL=http://localhost:5000
VITE_RAZORPAY_KEY_ID=<YOUR_RAZORPAY_KEY_ID>
VITE_ADMIN_ALLOWED_EMAILS=<ADMIN_EMAILS_COMMA_SEPARATED>
VITE_ADMIN_PASSWORD=<YOUR_ADMIN_PASSWORD>
```

Copy `server/.env.example` to `server/.env`:

```env
RAZORPAY_KEY_ID=<YOUR_RAZORPAY_KEY_ID>
RAZORPAY_KEY_SECRET=<YOUR_RAZORPAY_KEY_SECRET>
PORT=5000
```

> Never commit `.env` or `server/.env`. Both are excluded in `.gitignore`. Keep `RAZORPAY_KEY_SECRET` strictly on the backend.

### 3. Run Development Servers

```bash
# Terminal 1 — Frontend (http://localhost:5173)
npm run dev

# Terminal 2 — Payment Backend (http://localhost:5000)
cd server
npm start
```

### 4. Build, Lint & Test

```bash
npm run sitemap            # Regenerate public/sitemap.xml with current lastmod dates
npm run build              # Regenerate sitemap.xml + production build to dist/ (outputs stats.html)
npm run preview            # Preview production build locally
npm run lint               # Run ESLint across the project
npm test                   # Run Vitest unit tests
npm run deploy:live        # Disable maintenance mode, build, and deploy to Firebase Hosting
npm run deploy:maintenance # Enable maintenance mode, build, and deploy to Firebase Hosting
```

---

## Usage & Product Access

- **Live Website:** [openrootsystems.in](https://openrootsystems.in)
- **Software Hub:** [openrootsystems.in/softwares](https://openrootsystems.in/softwares)
- **Protected Tools:** Accessing tool workspaces (`/newsletter`, `/coevas-terminal`, `/travel-expense-manager`, `/makaut-grade-pro`, `/openroot-training`, `/gdrive-web-extension`) requires signing in via Google, Facebook, or GitHub on `/userlogin`.
- **Desktop Downloads:** Visit [`/softwares/coevas-terminal`](https://openrootsystems.in/softwares/coevas-terminal) for the latest Windows installer or browse all builds on [GitHub Releases](https://github.com/COMEONSOM/openroot-web/releases).

---

## Contributing

Contributions, bug reports, and feature suggestions are welcome.

1. **Fork** the repository on GitHub.
2. **Create a branch** for your change:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. **Make your changes** following the existing TypeScript, ESLint, and scoped CSS conventions.
4. **Verify locally** with `npm run lint`, `npm test`, and `npm run build`.
5. **Open a Pull Request** describing what changed, why, and any relevant screenshots or test results.

When reporting bugs, please include steps to reproduce, expected vs. actual behavior, browser/OS details, and any console errors.

---

## Security, Support & License

- **Security Policy:** See [SECURITY.md](SECURITY.md) and `public/.well-known/security.txt` for vulnerability reporting details.
- **Contact & Support:** [connect.openroot@gmail.com](mailto:connect.openroot@gmail.com) · [openrootsystems.in](https://openrootsystems.in)
- **License:** No open-source `LICENSE` file is currently included in this repository. All rights are reserved by Openroot Systems unless an explicit license is added by the repository owner.
