import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Tone = "yellow" | "coral" | "royal" | "blue" | "ink";
type Entry = { year: string; span: string; tone: Tone; title: string; org: string; text: string; tag: string };

const FONT_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap";

const PROFILE = {
  name: "Somnath Banerjee",
  firstName: "Somnath",
  lastName: "Banerjee",
  location: "Kolkata, West Bengal, India",
  linkedin: "https://www.linkedin.com/in/comeonsom",
  website: "https://openrootsystems.in",
  portrait: "/assets/founder-openroot-systems.avif",
};

const NAV_LINKS = [
  { id: "journey", label: "Journey" },
  { id: "build", label: "Build" },
  { id: "edge", label: "The edge" },
  { id: "contact", label: "Contact" },
];

const DOMAINS: Array<{ tone: Tone; label: string }> = [
  { tone: "yellow", label: "Education & empowerment" },
  { tone: "coral", label: "Industrial management" },
  { tone: "royal", label: "Technology & analytics" },
  { tone: "blue", label: "Finance & strategy" },
];

const EDUCATION: Entry[] = [
  { year: "2026", span: "Jul to 2028", tone: "blue", title: "MBA, Finance & Systems", org: "University of Calcutta", text: "Pursuing postgraduate management education with a focus on finance, operations and business strategy.", tag: "In progress" },
  { year: "2023", span: "to 2026", tone: "royal", title: "B.Tech, Computer Science", org: "MAKAUT, West Bengal (formerly WBUT)", text: "Completed an engineering degree in computer science, moving the profile from field measurement into software and technology.", tag: "Grade 7.06" },
  { year: "2020", span: "to 2023", tone: "yellow", title: "Technical Diploma, Surveying Engineering", org: "WBSCT&VE&SD", text: "Completed technical training in surveying engineering with a grade of 8.9, building the foundation in precision and fieldwork.", tag: "Grade 8.9" },
];

const EXPERIENCE: Entry[] = [
  { year: "2026", span: "Mar to present", tone: "royal", title: "Founder", org: "Openroot Systems · Kolkata", text: "Heads the company end to end. Delivers custom build softwares to automate processes, upskilling students and professionals with latest technologies for a better educated and empowered workforce.", tag: "Early-Stage Venture" },
  { year: "2025", span: "Mar to Feb 2026", tone: "coral", title: "Geomatics Division", org: "CMPDI, Coal India Limited · Ranchi", text: "Worked in the Geomatics Division of a Coal India subsidiary, applying surveying and geomatics expertise in a large industrial environment.", tag: "On-site Training" },
  { year: "2024", span: "Aug to Dec", tone: "yellow", title: "Instructor, Survey Department", org: "Govt. ITI · Tehatta-II, West Bengal", text: "Provided structured technical instruction and practical guidance to students in the Survey Department, supporting their academic learning and development of industry-relevant skills.", tag: "Full-time" },
  { year: "2022", span: "Jul to Aug", tone: "coral", title: "Intern, Supply Chain Operation", org: "Flipkart · Haringhata, West Bengal", text: "Managed workflow and manpower deployment. Developed team management skills and a working knowledge of professional ethics.", tag: "Internship" },
];

const ACHIEVEMENTS: Entry[] = [
  { year: "2026", span: "Mar", tone: "royal", title: "Google Analytics Certified", org: "Skillshop · Credential ID 176684373 · valid through Mar 2027", text: "Holds a current professional certification, establishing analytics as a verified competency.", tag: "Certification" },
];

const GROUPS = [
  { title: "Educational qualification", entries: EDUCATION },
  { title: "Professional experience", entries: EXPERIENCE },
  { title: "Achievements", entries: ACHIEVEMENTS },
];

const SERVICES = [
  { tone: "blue", title: "System automation", text: "Improve efficiency with intelligent system automation solutions." },
  { tone: "royal", title: "Upskilling with new technologies", text: "Learn beyond traditional syllabuses with innovative teaching that prepares you for tomorrow’s opportunities." },
];

const WORK: Array<{ tone: Tone; title: string; text: string; tag: string; href: string }> = [
  { tone: "ink", title: "Google drive automation system", text: "A system for automating file naming inside Google Drive.", tag: "Chrome extension", href: "https://openrootsystems.in/softwares/gdrive-web-extension" },
  { tone: "royal", title: "Media Downloader", text: "Download video/audio/posts instantly from multiple platforms including YouTube, Instagram, Facebook, Threads. Based on Electron.", tag: "Windows Application", href: "https://openrootsystems.in/softwares/coevas-terminal" },
  { tone: "yellow", title: "Travel expense manager", text: "Practical, situation-based React software to manage, distribute and track all travelling expenses, with a patented architecture.", tag: "Android App", href: "https://openrootsystems.in/softwares/travel-expense-manager" },
];

const EDGE: Array<{ tone: Tone; title: string; text: string }> = [
  { tone: "royal", title: "Software & digital products", text: "Building practical web products, applications and digital experiences through Openroot Systems." },
  { tone: "ink", title: "Process automation", text: "Developing tools that reduce repetitive work and make everyday business processes more efficient." },
  { tone: "royal", title: "Data & analytics", text: "Google Analytics certified, with an interest in using measurable insights to support better decisions." },
  { tone: "coral", title: "Industrial & field experience", text: "A foundation in surveying and geomatics, with exposure to technical, industrial and supply-chain environments." },
  { tone: "blue", title: "Finance & business systems", text: "MBA studies connecting financial thinking with information systems and business operations." },
  { tone: "yellow", title: "Education & empowerment", text: "Supporting practical technology learning and upskilling for students and early-career professionals." },
];

const CSS = `
  @import url('${FONT_STYLESHEET}');

  .fp {
    all: initial;
    display: block;
    position: relative;
    width: 100%;
    min-height: 100vh;
    overflow-x: clip;
    isolation: isolate;

    /* Palette */
    --bg: #F4F5F8;
    --surface: #FFFFFF;
    --obsidian: #090C14;
    --obsidian-2: #111625;
    --fg: #0A0D14;
    --fg-2: rgba(10, 13, 20, 0.70);
    --fg-3: rgba(10, 13, 20, 0.46);
    --line: rgba(10, 13, 20, 0.11);
    --line-strong: rgba(10, 13, 20, 0.24);
    --line-dark: rgba(255, 255, 255, 0.12);

    --accent: #1B3B99;
    --accent-d: #2563EB;
    --accent-glow: rgba(37, 99, 235, 0.22);
    --silver: #8B95A7;
    --grey: #475569;

    --max: 1220px;
    --ease: cubic-bezier(0.22, 1, 0.36, 1);

    background: var(--bg);
    color: var(--fg);
    font-family: "Inter", system-ui, -apple-system, sans-serif;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  .fp *, .fp *::before, .fp *::after { box-sizing: border-box; }
  .fp :where(p, h1, h2, h3, ul, ol, li, article, button, a) { margin: 0; }
  .fp a { color: inherit; text-decoration: none; }
  .fp ul, .fp ol { list-style: none; padding: 0; }
  .fp :focus-visible { outline: 2px solid var(--accent-d); outline-offset: 3px; }
  .fp ::selection { background: var(--obsidian); color: #fff; }

  .fp h1, .fp h2, .fp h3 {
    font-family: "Bricolage Grotesque", sans-serif;
    letter-spacing: -0.035em;
    line-height: 1.02;
  }

  .fp .mono {
    font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .fp .serif-em {
    font-family: "Instrument Serif", Georgia, serif;
    font-style: italic;
    font-weight: 400;
    letter-spacing: -0.01em;
  }

  .fp .wrap { width: min(var(--max), calc(100% - 2.75rem)); margin-inline: auto; }
  .fp section { padding: clamp(3rem, 6vw, 5rem) 0; scroll-margin-top: 5.5rem; }

  /* Semantic tone tokens */
  .fp .t-yellow { --a: #0A0D14; --on: #fff; }
  .fp .t-coral { --a: #64748B; --on: #fff; }
  .fp .t-royal { --a: var(--accent-d); --on: #fff; }
  .fp .t-blue { --a: #334155; --on: #fff; }
  .fp .t-ink { --a: #0A0D14; --on: #fff; }
  .fp .t-accent { --a: var(--accent-d); --on: #fff; }

  /* Ambient backdrop */
  .fp .aurora {
    position: fixed;
    inset: 0;
    z-index: -2;
    pointer-events: none;
    background:
      radial-gradient(960px circle at 92% -4%, rgba(37, 99, 235, 0.11), transparent 58%),
      radial-gradient(760px circle at 2% 68%, rgba(15, 23, 42, 0.06), transparent 60%);
  }

  .fp .grid-bg {
    position: absolute;
    inset: 0 0 auto 0;
    height: min(105vh, 980px);
    z-index: -1;
    pointer-events: none;
    background-image:
      linear-gradient(rgba(10, 13, 20, 0.065) 1px, transparent 1px),
      linear-gradient(90deg, rgba(10, 13, 20, 0.065) 1px, transparent 1px);
    background-size: 72px 72px;
    mask-image: radial-gradient(ellipse 85% 75% at 50% 8%, #000 18%, transparent 74%);
    -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 8%, #000 18%, transparent 74%);
  }

  /* NAV */
  .fp .nav {
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(244, 245, 248, 0.82);
    backdrop-filter: blur(18px) saturate(140%);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
    border-bottom: 1px solid var(--line);
  }
  .fp .nav-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.85rem 0;
  }
  .fp .brand {
    font-family: "Bricolage Grotesque", sans-serif;
    font-weight: 800;
    font-size: 1.18rem;
    letter-spacing: -0.04em;
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
  }
  .fp .brand-mark {
    width: 9px;
    height: 9px;
    background: var(--accent-d);
    display: inline-block;
    flex-shrink: 0;
  }
  .fp .nav-links {
    display: flex;
    gap: 0.2rem;
    padding: 0.25rem;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.78);
    font-size: 0.86rem;
    font-weight: 500;
  }
  .fp .nav-links a {
    padding: 0.38rem 0.95rem;
    color: var(--fg-2);
    transition: background-color 0.25s var(--ease), color 0.25s var(--ease);
  }
  .fp .nav-links a:hover { color: var(--fg); background: rgba(10, 13, 20, 0.045); }
  .fp .nav-links a.active { background: var(--obsidian); color: #fff; }
  .fp .progress {
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background: linear-gradient(90deg, var(--obsidian), var(--accent-d) 70%, #60A5FA);
    transform-origin: left;
    transform: scaleX(var(--p, 0));
  }

  /* BUTTONS */
  .fp .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    min-height: 48px;
    padding: 0.75rem 1.55rem;
    font-weight: 600;
    font-size: 0.92rem;
    letter-spacing: -0.01em;
    border: 1px solid transparent;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }
  .fp .btn .arrow {
    display: inline-block;
    transition: transform 0.24s var(--ease);
  }
  .fp .btn:hover .arrow { transform: translate(2px, -2px); }
  .fp .btn-blue {
    background: var(--obsidian);
    color: #fff;
    border-color: var(--obsidian);
  }
  .fp .btn-blue:hover {
    background: var(--accent);
    border-color: var(--accent);
  }
  .fp .btn-white {
    background: #fff;
    color: var(--obsidian);
    border-color: #fff;
  }
  .fp .btn-white:hover {
    background: #E8EEFF;
    border-color: #C7D7FF;
    color: var(--accent);
  }
  .fp .btn-ghost-dark {
    background: transparent;
    color: #fff;
    border-color: rgba(255, 255, 255, 0.28);
  }
  .fp .btn-ghost-dark:hover {
    background: rgba(255, 255, 255, 0.07);
    border-color: rgba(255, 255, 255, 0.48);
    color: #fff;
  }
  .fp .btn-line {
    border-color: var(--line-strong);
    background: rgba(255, 255, 255, 0.55);
    color: var(--fg);
  }
  .fp .btn-line:hover {
    background: #EAF0FF;
    border-color: #AFC4F8;
    color: var(--accent);
  }
  .fp .btn-ink {
    background: var(--obsidian);
    color: #fff;
    border-color: var(--obsidian);
  }
  .fp .btn-ink:hover {
    background: var(--accent);
    border-color: var(--accent);
  }
  .fp .btn:active { opacity: 0.9; }
  .fp .nav .btn { min-height: 38px; padding: 0.42rem 1.05rem; font-size: 0.85rem; }

  /* HERO */
  .fp .hero { padding-top: clamp(2.5rem, 5.5vw, 4.5rem); padding-bottom: clamp(2.5rem, 5vw, 4rem); }
  .fp .hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
    gap: clamp(2.5rem, 5.5vw, 4.8rem);
    align-items: center;
  }
  .fp h1 {
    font-weight: 800;
    font-size: clamp(3.2rem, 10.5vw, 7.2rem);
    line-height: 0.91;
    letter-spacing: -0.055em;
  }
  .fp h1 .name-line { display: block; }
  .fp h1 .name-line:last-child {
    color: transparent;
    -webkit-text-stroke: 1.5px rgba(10, 13, 20, 0.55);
    background: linear-gradient(125deg, #334155 0%, #64748B 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-stroke: 0;
  }

  .fp .role {
    margin-top: 1.55rem;
    font-family: "Bricolage Grotesque", sans-serif;
    font-weight: 700;
    font-size: clamp(1.35rem, 2.5vw, 2rem);
    letter-spacing: -0.03em;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.45rem;
  }
  .fp .role b {
    background: var(--obsidian);
    color: #fff;
    padding: 0.08em 0.48em;
    white-space: nowrap;
  }
  .fp .bio {
    margin-top: 1.25rem;
    max-width: 37rem;
    color: var(--fg-2);
    font-size: clamp(1rem, 1.4vw, 1.09rem);
    line-height: 1.68;
  }
  .fp .hero-cta { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }

  /* Editorial Portrait Frame */
  .fp .photo-stack {
    position: relative;
    width: min(100%, 410px);
    justify-self: end;
    padding: 0 14px 14px 0;
  }
  .fp .photo-stack::after {
    content: "";
    position: absolute;
    inset: 14px 0 0 14px;
    border: 1px solid var(--line-strong);
    background: repeating-linear-gradient(
      -45deg,
      rgba(10, 13, 20, 0.03),
      rgba(10, 13, 20, 0.03) 4px,
      transparent 4px,
      transparent 10px
    );
    z-index: 0;
    pointer-events: none;
  }
  .fp .photo {
    position: relative;
    z-index: 1;
    aspect-ratio: 4 / 5;
    overflow: hidden;
    background: linear-gradient(155deg, #161C2C, #090C14);
    display: grid;
    place-items: center;
    border: 1px solid rgba(10, 13, 20, 0.18);
    box-shadow: 0 28px 60px -28px rgba(9, 12, 20, 0.45);
  }
  .fp .photo img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.7s var(--ease), filter 0.5s var(--ease);
  }
  .fp .photo:hover img { transform: scale(1.035); }
  .fp .photo::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(9, 12, 20, 0.55) 0%, transparent 38%);
    pointer-events: none;
  }
  .fp .photo span.fallback {
    font-family: "Bricolage Grotesque", sans-serif;
    font-weight: 800;
    font-size: clamp(2.2rem, 6vw, 3.4rem);
    color: rgba(255, 255, 255, 0.85);
    letter-spacing: -0.04em;
  }
  .fp .photo-caption {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 2;
    padding: 0.9rem 1.05rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: rgba(255, 255, 255, 0.9);
    font-size: 0.68rem;
  }

  /* NOW CARDS — high-contrast editorial duo */
  .fp .now {
    margin-top: clamp(3rem, 6vw, 4.5rem);
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 1rem;
  }
  .fp .card {
    position: relative;
    border: 1px solid var(--line);
    background: var(--surface);
    box-shadow: 0 1px 2px rgba(10, 13, 20, 0.03), 0 10px 28px -22px rgba(10, 13, 20, 0.22);
    overflow: hidden;
    transition: border-color 0.25s var(--ease), transform 0.28s var(--ease), box-shadow 0.28s var(--ease);
  }
  .fp .now-card {
    padding: clamp(1.65rem, 3.2vw, 2.4rem);
    min-height: 200px;
    display: flex;
    flex-direction: column;
    /* Keep the date and heading block top-aligned in both cards. */
    justify-content: flex-start;
    gap: 1rem;
  }
  .fp .now-card.is-dark {
    background:
      radial-gradient(420px circle at 100% 0%, rgba(37, 99, 235, 0.28), transparent 62%),
      var(--obsidian);
    border-color: rgba(255, 255, 255, 0.14);
    color: #fff;
    box-shadow: 0 24px 50px -28px rgba(9, 12, 20, 0.65);
  }
  .fp .now-card.is-dark small { color: #93C5FD; }
  .fp .now-card.is-dark p { color: rgba(255, 255, 255, 0.72); }
  .fp .now-card small {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.72rem;
    font-weight: 500;
    color: var(--fg-3);
  }
  .fp .now-card h2 { font-size: clamp(1.65rem, 3vw, 2.45rem); letter-spacing: -0.04em; }
  .fp .now-card p { color: var(--fg-2); font-size: 0.98rem; max-width: 34rem; }

  .fp .legend {
    margin-top: 1.6rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    align-items: center;
    font-size: 0.82rem;
    color: var(--fg-2);
  }
  .fp .legend b {
    font-size: 0.72rem;
    font-weight: 600;
    color: var(--fg-3);
    margin-right: 0.45rem;
  }
  .fp .pill {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.34rem 0.78rem;
    font-weight: 500;
    font-size: 0.82rem;
    background: #fff;
    border: 1px solid var(--line);
    color: var(--fg);
  }
  .fp .pill::before {
    content: "";
    width: 6px;
    height: 6px;
    background: var(--a);
  }

  /* OBSIDIAN DOMAIN BAND */
  .fp .marquee {
    overflow: hidden;
    background: var(--obsidian);
    color: rgba(255, 255, 255, 0.88);
    border-block: 1px solid rgba(255, 255, 255, 0.1);
    padding: 1.15rem 0;
  }
  .fp .marquee-track {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 2.8rem;
    width: max-content;
    font-family: "Bricolage Grotesque", sans-serif;
    font-weight: 600;
    font-size: clamp(0.98rem, 1.7vw, 1.2rem);
    letter-spacing: -0.02em;
    white-space: nowrap;
    animation: fp-domain-loop 34s linear infinite;
    will-change: transform;
  }
  @keyframes fp-domain-loop {
    to { transform: translateX(-50%); }
  }
  .fp .marquee-item {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    white-space: nowrap;
  }
  .fp .marquee-idx {
    font-size: 0.68rem;
    color: #60A5FA;
  }

  /* SECTION HEADERS */
  .fp .head {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.95fr);
    gap: 2rem;
    align-items: end;
    margin-bottom: clamp(2rem, 4vw, 3.2rem);
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--line);
  }
  .fp .head h2 {
    font-size: clamp(2.35rem, 5.2vw, 4.3rem);
    font-weight: 800;
    letter-spacing: -0.045em;
  }
  .fp .head p {
    color: var(--fg-2);
    max-width: 30rem;
    justify-self: end;
    font-size: 1.02rem;
  }

  /* TIMELINE */
  .fp .group + .group { margin-top: clamp(2.8rem, 5vw, 4rem); }
  .fp .sub {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem 1rem;
    margin-bottom: 1.5rem;
    font-size: clamp(1.35rem, 2.3vw, 1.85rem);
  }
  .fp .sub span {
    font-size: 0.72rem;
    font-weight: 500;
    color: var(--fg-3);
  }
  .fp .tl { position: relative; display: grid; gap: 1rem; }
  .fp .tl-row {
    display: grid;
    grid-template-columns: 165px minmax(0, 1fr);
    gap: 1.6rem;
    position: relative;
  }
  .fp .tl-date {
    padding-top: 1.6rem;
    text-align: right;
    padding-right: 1.6rem;
  }
  .fp .tl-date strong {
    display: block;
    font-family: "Bricolage Grotesque", sans-serif;
    font-size: 1.75rem;
    letter-spacing: -0.04em;
    line-height: 1;
    transition: color 0.22s var(--ease);
  }
  .fp .tl-row.is-active .tl-date strong { color: var(--accent-d); }
  .fp .tl-date span {
    display: block;
    margin-top: 0.4rem;
    color: var(--fg-3);
    font-size: 0.72rem;
  }
  .fp .tl-row::before {
    content: "";
    position: absolute;
    left: calc(165px - 0.8rem);
    top: 0;
    bottom: -1rem;
    width: 1px;
    background: var(--line);
    transform: translateX(-50%);
    transition: background-color 0.25s var(--ease);
  }
  .fp .tl-row:last-child::before { bottom: 0; }
  .fp .tl-row::after {
    content: "";
    position: absolute;
    left: calc(165px - 0.8rem);
    top: 1.9rem;
    width: 9px;
    height: 9px;
    background: #fff;
    border: 2px solid var(--a);
    transform: translateX(-50%);
    transition: background-color 0.25s var(--ease), box-shadow 0.25s var(--ease), transform 0.25s var(--ease);
  }
  .fp .tl-row.is-active::before { background: color-mix(in srgb, var(--a) 60%, var(--line)); }
  .fp .tl-row.is-active::after {
    background: var(--a);
    box-shadow: 0 0 0 5px color-mix(in srgb, var(--a) 16%, transparent);
    transform: translateX(-50%) scale(1.15);
  }
  .fp .tl-card {
    padding: 1.65rem 1.85rem;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 1rem 2rem;
    align-items: start;
  }
  .fp .tl-row.is-active .tl-card {
    border-color: var(--line-strong);
    box-shadow: 0 14px 30px -26px rgba(9, 12, 20, 0.24);
  }
  .fp .tl-card:hover {
    border-color: var(--line-strong);
  }
  .fp .tl-card h3 { font-size: clamp(1.28rem, 2.1vw, 1.65rem); }
  .fp .tl-card .org {
    margin-top: 0.35rem;
    font-weight: 500;
    font-size: 0.94rem;
    color: color-mix(in srgb, var(--a) 72%, var(--fg));
  }
  .fp .tl-card p {
    margin-top: 0.75rem;
    color: var(--fg-2);
    max-width: 39rem;
    font-size: 0.95rem;
  }
  .fp .tag {
    display: inline-flex;
    align-items: center;
    padding: 0;
    font-size: 0.7rem;
    font-weight: 600;
    white-space: nowrap;
    border: 0;
    background: transparent;
    color: var(--a);
  }
  .fp .tl-card .tag {
    justify-self: end;
    width: max-content;
    max-width: 100%;
    color: color-mix(in srgb, var(--a) 88%, #000);
  }

  /* BUILD SECTION */
  .fp .build {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    gap: 1rem;
  }
  .fp .big {
    padding: clamp(2rem, 4.2vw, 3.2rem);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2.6rem;
    min-height: 360px;
    background:
      radial-gradient(560px circle at 95% 5%, rgba(37, 99, 235, 0.34), transparent 60%),
      linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
      var(--obsidian);
    background-size: auto, 48px 48px, 48px 48px, auto;
    color: #fff;
    border-color: rgba(255, 255, 255, 0.14);
    box-shadow: 0 30px 60px -32px rgba(9, 12, 20, 0.65);
  }
  .fp .big h3 { font-size: clamp(2.1rem, 4.2vw, 3.5rem); letter-spacing: -0.045em; }
  .fp .big p {
    margin-top: 1.05rem;
    max-width: 32rem;
    color: rgba(255, 255, 255, 0.76);
    font-size: 1.03rem;
    line-height: 1.65;
  }

  .fp .svc { display: grid; gap: 1rem; }
  .fp .svc-item {
    padding: 1.75rem 1.85rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.75rem;
  }
  .fp .svc-item:hover {
    box-shadow: 0 14px 30px -26px rgba(9, 12, 20, 0.2);
  }
  .fp .svc-item h3 { font-size: 1.4rem; }
  .fp .svc-item p { color: var(--fg-2); font-size: 0.95rem; }

  .fp .work {
    margin-top: 1rem;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }
  .fp .work-card {
    padding: 1.85rem 1.75rem 1.65rem;
    min-height: 265px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.8rem;
  }
  
  .fp a.work-card { cursor: pointer; }
  .fp a.work-card:hover {
    transform: translateY(-3px);
    border-color: var(--line-strong);
    box-shadow: 0 18px 34px -28px rgba(9, 12, 20, 0.26);
  }
  .fp .work-card h3 { font-size: 1.48rem; letter-spacing: -0.03em; }
  .fp .work-card p { margin-top: 0.65rem; color: var(--fg-2); font-size: 0.94rem; }
  .fp .work-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.1rem;
    border-top: 1px solid var(--line);
  }
  .fp .go {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border: 1px solid var(--line);
    font-size: 1.05rem;
    transition: background-color 0.22s var(--ease), color 0.22s var(--ease), border-color 0.22s var(--ease), transform 0.22s var(--ease);
  }
  .fp a.work-card:hover .go {
    background: var(--obsidian);
    border-color: var(--obsidian);
    color: #fff;
    transform: translate(2px, -2px);
  }

  /* EDGE — Swiss 1px Hairline Bento */
  .fp .edge {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1px;
    background: var(--line);
    border: 1px solid var(--line);
  }
  .fp .edge-tile {
    padding: 2rem 1.8rem;
    min-height: 215px;
    background: var(--surface);
    border: 0;
    box-shadow: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.5rem;
    transition: background-color 0.25s var(--ease);
  }
  .fp .edge-tile:hover { background: #F9FAFD; }
  .fp .edge-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .fp .edge-idx { font-size: 0.7rem; color: var(--fg-3); }
  .fp .edge-tile h3 { font-size: 1.55rem; margin-top: 0.8rem; }
  .fp .edge-tile p { font-size: 0.94rem; color: var(--fg-2); }

  .fp .edge-base {
    margin-top: 1rem;
    padding: 1.5rem 1.85rem;
    background: var(--obsidian);
    color: #fff;
    border-color: rgba(255, 255, 255, 0.12);
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.5rem;
    align-items: center;
    justify-content: space-between;
  }
  .fp .edge-base b {
    font-family: "Bricolage Grotesque", sans-serif;
    font-size: 1.28rem;
    letter-spacing: -0.025em;
  }
  .fp .edge-base span { color: rgba(255, 255, 255, 0.72); font-size: 0.95rem; }

  /* CONTACT MONOLITH */
  .fp .contact {
    padding: clamp(2.4rem, 6vw, 4.8rem);
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr);
    gap: 2.5rem;
    align-items: end;
    position: relative;
    overflow: hidden;
    background:
      radial-gradient(640px circle at 100% 0%, rgba(37, 99, 235, 0.34), transparent 58%),
      radial-gradient(480px circle at 0% 100%, rgba(37, 99, 235, 0.16), transparent 60%),
      var(--obsidian);
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 36px 70px -36px rgba(9, 12, 20, 0.72);
  }
  .fp .contact h2 {
    font-size: clamp(2.4rem, 6vw, 5.1rem);
    font-weight: 800;
    letter-spacing: -0.05em;
    line-height: 0.95;
  }
  .fp .contact p {
    margin-top: 1.3rem;
    max-width: 31rem;
    color: rgba(255, 255, 255, 0.74);
    font-size: 1.03rem;
  }
  .fp .contact-actions { display: grid; gap: 0.75rem; }

  /* FOOTER */
  .fp footer {
    padding: 2rem 0 2.8rem;
    border-top: 1px solid var(--line);
    color: var(--fg-3);
    font-size: 0.84rem;
  }
  .fp .foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
  }

  /* RESPONSIVE */
  @media (max-width: 980px) {
    .fp .hero-grid, .fp .build, .fp .contact, .fp .head { grid-template-columns: 1fr; }
    .fp .head p { justify-self: start; }
    .fp .photo-stack { justify-self: start; width: min(100%, 360px); }
    .fp .edge { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .fp .work { grid-template-columns: 1fr; }
    .fp .work-card { min-height: 0; }
    .fp .big { min-height: 0; gap: 1.6rem; }
  }
  @media (max-width: 760px) {
    .fp .nav-links { display: none !important; }
    .fp .now { grid-template-columns: 1fr; }
    .fp .now-card {
      min-height: 0;
      padding: 1.4rem;
      gap: 0.85rem;
    }
    .fp .tl-row { grid-template-columns: 1fr; gap: 0.5rem; padding-left: 1.45rem; }
    .fp .tl-row::before { left: 0; transform: translateX(-50%); }
    .fp .tl-row::after { left: 0; top: 0.55rem; transform: translateX(-50%); }
    .fp .tl-date { padding: 0; text-align: left; display: flex; align-items: baseline; gap: 0.8rem; }
    .fp .tl-date span { margin-top: 0; }
    .fp .tl-card { grid-template-columns: minmax(0, 1fr); padding: 1.35rem; }
    .fp .tl-card .tag { grid-column: 1; justify-self: end; width: max-content; max-width: 100%; }
  }
  @media (max-width: 520px) {
    .fp .wrap { width: calc(100% - 2rem); }
    .fp .edge { grid-template-columns: 1fr; }
    .fp .edge-tile { min-height: 0; }
    .fp .hero-cta .btn { width: 100%; }
  }
  @media (prefers-reduced-motion: reduce) {
    .fp .marquee-track { animation: none !important; }
    .fp *, .fp *::before, .fp *::after {
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

const clamp = (v: number, a: number, b: number): number => Math.min(b, Math.max(a, v));
const pad = (n: number): string => String(n + 1).padStart(2, "0");

/** Ensures Google Fonts are loaded into document.head so Shadow DOM renders them reliably. */
function useFonts(): void {
  useEffect(() => {
    const id = "fp-editorial-fonts";
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = FONT_STYLESHEET;
    document.head.appendChild(link);
  }, []);
}

/** Keeps the slim reading-progress indicator in sync with page scrolling. */
function useEffects(
  rootRef: React.RefObject<HTMLDivElement | null>,
  barRef: React.RefObject<HTMLDivElement | null>
): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        barRef.current?.style.setProperty("--p", max > 0 ? clamp(window.scrollY / max, 0, 1).toFixed(4) : "0");
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [rootRef, barRef]);
}

function useActiveSection(ids: string[], rootRef: React.RefObject<HTMLElement | null>): string {
  const [active, setActive] = useState("");
  const key = ids.join("|");
  useEffect(() => {
    const scope = rootRef.current;
    const targets = key
      .split("|")
      .map((id) => scope?.querySelector<HTMLElement>(`#${id}`) ?? document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key, rootRef]);
  return active;
}

/** Highlights the timeline entry nearest the reading position without heavy scroll effects. */
function useActiveTimeline(rootRef: React.RefObject<HTMLElement | null>): string {
  const [active, setActive] = useState("");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let raf = 0;
    const update = () => {
      raf = 0;
      const anchorY = window.innerHeight * 0.46;
      const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-timeline-id]"));
      let nextActive = "";
      let nearestDistance = Number.POSITIVE_INFINITY;

      rows.forEach((row) => {
        const rect = row.getBoundingClientRect();
        if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;

        const crossesReadingLine = rect.top <= anchorY && rect.bottom >= anchorY;
        const center = (rect.top + rect.bottom) / 2;
        const distance = crossesReadingLine ? 0 : Math.abs(center - anchorY);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nextActive = row.dataset.timelineId ?? "";
        }
      });

      setActive((current) => (current === nextActive ? current : nextActive));
    };

    const scheduleUpdate = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    update();

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [rootRef]);

  return active;
}

function scrollToId(id: string, scope?: ParentNode): void {
  if (id === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = scope?.querySelector<HTMLElement>(`#${id}`) ?? document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function AnchorLink({
  id,
  className,
  children,
  current,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
  current?: boolean;
}) {
  return (
    <a
      href={`#${id}`}
      className={className}
      aria-current={current ? "true" : undefined}
      onClick={(e) => {
        e.preventDefault();
        scrollToId(id, e.currentTarget.getRootNode() as ParentNode);
      }}
    >
      {children}
    </a>
  );
}

function TimelineRow({ entry, active, timelineId }: { entry: Entry; active: boolean; timelineId: string }) {
  return (
    <li
      data-timeline-id={timelineId}
      className={`tl-row ${entry.title === "Founder" ? "t-accent" : `t-${entry.tone}`} ${active ? "is-active" : ""}`}
    >
      <div className="tl-date">
        <strong>{entry.year}</strong>
        <span className="mono">{entry.span}</span>
      </div>
      <article className="card tl-card">
        <div>
          <h3>{entry.title}</h3>
          <div className="org">{entry.org}</div>
          <p>{entry.text}</p>
        </div>
        <span className="tag mono">{entry.tag}</span>
      </article>
    </li>
  );
}

function SectionHead({
  id,
  title,
  text,
}: {
  id: string;
  title: string;
  text: string;
}) {
  return (
    <div className="head">
      <h2 id={id}>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function FounderPortfolioContent(): React.JSX.Element {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useFonts();
  useEffects(rootRef, barRef);
  const active = useActiveSection(NAV_LINKS.map((l) => l.id), rootRef);
  const activeTimeline = useActiveTimeline(rootRef);

  return (
    <div ref={rootRef} className="fp">
      <style>{CSS}</style>
      <div className="aurora" aria-hidden="true" />

      <header className="nav">
        <div ref={barRef} className="progress" aria-hidden="true" />
        <div className="wrap">
          <div className="nav-row">
            <AnchorLink id="top" className="brand">
              <span className="brand-mark" aria-hidden="true" />
              {PROFILE.name}
            </AnchorLink>
            <nav className="nav-links" aria-label="Primary">
              {NAV_LINKS.map((l) => (
                <AnchorLink key={l.id} id={l.id} className={active === l.id ? "active" : ""} current={active === l.id}>
                  {l.label}
                </AnchorLink>
              ))}
            </nav>
            <a className="btn btn-blue" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              Connect <span className="arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-label="Introduction">
          <div className="grid-bg" aria-hidden="true" />
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <h1>
                  <span className="name-line">{PROFILE.firstName}</span>
                  <span className="name-line">{PROFILE.lastName}</span>
                </h1>
                <p className="role">
                  Founder, <b>Openroot Systems</b>
                </p>
                <p className="bio">
                  I believe in building with purpose, turning ideas into things people can truly use. Through Openroot Systems, I’m creating, learning, and exploring better ways of doing things. Alongside this, I’m pursuing an MBA in Finance &amp; Operations at the University of Calcutta. I’m still learning and building, but I believe meaningful work speaks for itself.
                </p>
                <div className="hero-cta">
                  <a className="btn btn-blue" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                    Start a conversation <span className="arrow" aria-hidden="true">↗</span>
                  </a>
                  <AnchorLink id="journey" className="btn btn-line">
                    See the journey
                  </AnchorLink>
                </div>
              </div>

              <div className="photo-stack">
                <div className="photo">
                  {imgFailed ? (
                    <span className="fallback" aria-hidden="true">#comeonsom</span>
                  ) : (
                    <img
                      src={PROFILE.portrait}
                      alt={`Portrait of ${PROFILE.name}`}
                      loading="eager"
                      onError={() => setImgFailed(true)}
                    />
                  )}
                  <div className="photo-caption mono" aria-hidden="true">
                    <span>{PROFILE.name}</span>
                    <span>EST. 2026</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="now">
              <div className="card now-card is-dark t-accent">
                <small className="mono">From March 2026</small>
                <div>
                  <h2>Founder, Openroot Systems</h2>
                  <p>Fast Integrated Software Support and a Prompt Engineering Learning Platform, from Kolkata.</p>
                </div>
              </div>
              <div className="card now-card t-ink">
                <small className="mono">From July 2026</small>
                <div>
                  <h2>MBA, Finance &amp; Systems</h2>
                  <p>University of Calcutta, Batch (2026-2028).</p>
                </div>
              </div>
            </div>

            <div className="legend" aria-label="Working domains">
              <b className="mono">Working domains</b>
              {DOMAINS.map((d) => (
                <span key={d.label} className={`pill t-${d.tone}`}>
                  {d.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...DOMAINS, ...DOMAINS].map((d, idx) => (
              <span className="marquee-item" key={`${d.label}-${idx}`}>
                <span className="marquee-idx mono">{pad(idx % DOMAINS.length)}</span>
                {d.label}
              </span>
            ))}
          </div>
        </div>

        <section id="journey" aria-labelledby="journey-h">
          <div className="wrap">
            <SectionHead
              id="journey-h"
              title="From precision to product."
              text="A formal record of education, experience and achievements."
            />
            {GROUPS.map((group) => (
              <div className="group" key={group.title}>
                <h3 className="sub">
                  {group.title}
                  <span className="mono">Most recent first</span>
                </h3>
                <ol className="tl">
                  {group.entries.map((entry) => {
                    const timelineId = `${group.title}:${entry.year}:${entry.title}`;
                    return (
                      <TimelineRow
                        key={timelineId}
                        entry={entry}
                        timelineId={timelineId}
                        active={activeTimeline === timelineId}
                      />
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section id="build" aria-labelledby="build-h">
          <div className="wrap">
            <SectionHead
              id="build-h"
              title="What I build."
              text="Practical technology for businesses that need to be seen and to work properly online."
            />
            <div className="build">
              <div className="card big">
                <div>
                  <h3>Openroot Systems</h3>
                  <p>
                    Openroot Systems is the MSME-registered business I founded in March 2026. Openroot Systems is its
                    independent product brand, delivering frontend web development, SEO and digital products.
                  </p>
                </div>
                <div>
                  <a className="btn btn-white" href={PROFILE.website} target="_blank" rel="noreferrer">
                    Visit openrootsystems.in <span className="arrow" aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <div className="svc">
                {SERVICES.map((s) => (
                  <div className={`card svc-item t-${s.tone}`} key={s.title}>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="work">
              {WORK.map((w) => (
                <a
                  className={`card work-card t-${w.tone}`}
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${w.title}, ${w.tag} (opens in a new tab)`}
                  key={w.title}
                >
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                  <span className="work-foot">
                    <span className="tag mono">{w.tag}</span>
                    <span className="go" aria-hidden="true">↗</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="edge" aria-labelledby="edge-h">
          <div className="wrap">
            <SectionHead
              id="edge-h"
              title="Where experience comes together."
              text="Software, automation, analytics, industrial exposure and business education shape a practical approach to solving problems."
            />
            <div className="edge">
              {EDGE.map((e, idx) => (
                <div className={`edge-tile t-${e.tone}`} key={e.title}>
                  <div>
                    <div className="edge-top">
                      <span className="edge-idx mono">{pad(idx)}</span>
                    </div>
                    <h3>{e.title}</h3>
                  </div>
                  <p>{e.text}</p>
                </div>
              ))}
            </div>
            <div className="card edge-base t-yellow">
              <b>Foundation: a strong character</b>
              <span>Supporting education and helping small businesses adopt practical digital tools.</span>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-h">
          <div className="wrap">
            <div className="contact">
              <div>
                <h2 id="contact-h">
                  Let&apos;s build something <span className="serif-em">impactful</span> together.
                </h2>
                <p>Open to product collaboration and professional opportunities, on-site, hybrid or remote.</p>
              </div>
              <div className="contact-actions">
                <a className="btn btn-white" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  Connect on LinkedIn <span className="arrow" aria-hidden="true">↗</span>
                </a>
                <a className="btn btn-ghost-dark" href={PROFILE.website} target="_blank" rel="noreferrer">
                  Visit Openroot Systems <span className="arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span>© 2026 {PROFILE.name} · Openroot Systems</span>
          <span className="mono">{PROFILE.location}</span>
        </div>
      </footer>
    </div>
  );
}

export default function FounderPortfolio(): React.JSX.Element {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shadowRoot, setShadowRoot] = useState<ShadowRoot | null>(null);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    setShadowRoot(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
    return undefined;
  }, []);

  return (
    <div
      ref={hostRef}
      data-founder-profile-host
      style={{ display: "block", width: "100%", maxWidth: "none", minWidth: 0, margin: 0, padding: 0 }}
    >
      {shadowRoot ? createPortal(<FounderPortfolioContent />, shadowRoot) : null}
    </div>
  );
}