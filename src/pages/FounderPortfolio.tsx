import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Tone = "yellow" | "coral" | "mint" | "blue" | "ink";
type Entry = { year: string; span: string; tone: Tone; title: string; org: string; text: string; tag: string };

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
  { tone: "mint", label: "Technology & analytics" },
  { tone: "blue", label: "Finance & strategy" },
];

const EDUCATION: Entry[] = [
  { year: "2026", span: "Jul to 2028", tone: "blue", title: "MBA, Finance & Systems", org: "University of Calcutta", text: "Pursuing postgraduate management education with a focus on finance, operations and business strategy.", tag: "In progress" },
  { year: "2023", span: "to 2026", tone: "mint", title: "B.Tech, Computer Science", org: "MAKAUT, West Bengal (formerly WBUT)", text: "Completed an engineering degree in computer science, moving the profile from field measurement into software and technology.", tag: "Grade 7.06" },
  { year: "2020", span: "to 2023", tone: "yellow", title: "Technical Diploma, Surveying Engineering", org: "WBSCT&VE&SD", text: "Completed technical training in surveying engineering with a grade of 8.9, building the foundation in precision and fieldwork.", tag: "Grade 8.9" },
];

const EXPERIENCE: Entry[] = [
  { year: "2026", span: "Mar to present", tone: "mint", title: "Founder", org: "Openroot Systems · Kolkata", text: "Heads the company end to end. Delivers custom build softwares to automate processes, upskilling students and professionals with latest technologies for a better educated and empowered workforce.", tag: "Early-Stage Venture" },
  { year: "2025", span: "Mar to Feb 2026", tone: "coral", title: "Geomatics Division", org: "CMPDI, Coal India Limited · Ranchi", text: "Worked in the Geomatics Division of a Coal India subsidiary, applying surveying and geomatics expertise in a large industrial environment.", tag: "On-site Training" },
  { year: "2024", span: "Aug to Dec", tone: "yellow", title: "Instructor, Survey Department", org: "Govt. ITI · Tehatta-II, West Bengal", text: "Provided structured technical instruction and practical guidance to students in the Survey Department, supporting their academic learning and development of industry-relevant skills.", tag: "Full-time" },
  { year: "2022", span: "Jul to Aug", tone: "coral", title: "Intern, Supply Chain Operation", org: "Flipkart · Haringhata, West Bengal", text: "Managed workflow and manpower deployment. Developed team management skills and a working knowledge of professional ethics.", tag: "Internship" },
];

const ACHIEVEMENTS: Entry[] = [
  { year: "2026", span: "Mar", tone: "mint", title: "Google Analytics Certified", org: "Skillshop · Credential ID 176684373 · valid through Mar 2027", text: "Holds a current professional certification, establishing analytics as a verified competency.", tag: "Certification" },
];

const GROUPS = [
  { title: "Educational qualification", entries: EDUCATION },
  { title: "Professional experience", entries: EXPERIENCE },
  { title: "Achievements", entries: ACHIEVEMENTS },
];

const SERVICES = [
  { tone: "blue", title: "System automation", text: "Improve efficiency with intelligent system automation solutions." },
  { tone: "mint", title: "Upskilling with new technologies", text: "Learn beyond traditional syllabuses with innovative teaching that prepares you for tomorrow’s opportunities." },
];

const WORK: Array<{ tone: Tone; title: string; text: string; tag: string; href: string }> = [
  { tone: "ink", title: "Google drive automation system", text: "A system for automating file naming inside Google Drive.", tag: "Chrome extension", href: "https://openrootsystems.in/softwares/gdrive-web-extension" },
  { tone: "mint", title: "Media Downloader", text: "Download video/audio/posts instantly from multiple platforms including YouTube, Instagram, Facebook, Threads. Based on Electron.", tag: "Windows Application", href: "https://openrootsystems.in/softwares/coevas-terminal" },
  { tone: "yellow", title: "Travel expense manager", text: "Practical, situation-based React software to manage, distribute and track all travelling expenses, with a patented architecture.", tag: "Android App", href: "https://openrootsystems.in/softwares/travel-expense-manager" },
];

const EDGE: Array<{ tone: Tone; title: string; text: string }> = [
  { tone: "mint", title: "Technology", text: "B.Tech in Computer Science and a company that ships web products." },
  { tone: "mint", title: "Analytics", text: "Google Analytics Certified, so decisions start from data." },
  { tone: "mint", title: "AI", text: "Part of how I build, from voice assistants to smarter products." },
  { tone: "coral", title: "Operations", text: "Workflow and manpower experience, now studied formally." },
  { tone: "blue", title: "Finance", text: "MBA specialisation in Finance & Operations." },
  { tone: "blue", title: "Strategy", text: "Where the other five meet, and where I'm heading." },
];

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600&display=swap');

  .fp {
    all: initial; display: block; position: relative; width: 100%; min-height: 100vh; overflow-x: clip; isolation: isolate;
    --accent: #8CF5CB; --silver: #C4C9D3; --grey: #8B92A0;
    --bg: #05060A; --fg: #F3F5FA; --fg-2: rgba(243,245,250,.72); --fg-3: rgba(243,245,250,.5);
    --line: rgba(255,255,255,.14); --max: 1200px; --ease: cubic-bezier(.16,1,.3,1);
    --mx: 50%; --my: 20%;
    background: var(--bg); color: var(--fg); font-family: "Inter", system-ui, sans-serif; line-height: 1.6; -webkit-font-smoothing: antialiased;
  }
  .fp *, .fp *::before, .fp *::after { box-sizing: border-box; }
  .fp :where(p, h1, h2, h3, ul, ol, li, article, button, a) { margin: 0; }
  .fp a { color: inherit; text-decoration: none; }
  .fp ul, .fp ol { list-style: none; padding: 0; }
  .fp :focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
  .fp h1, .fp h2, .fp h3 { font-family: "Bricolage Grotesque", sans-serif; letter-spacing: -.03em; line-height: 1.02; }
  .fp .wrap { width: min(var(--max), calc(100% - 2.5rem)); margin-inline: auto; }
  .fp section { padding: clamp(2rem, 4.5vw, 3.5rem) 0; scroll-margin-top: 5rem; }

  .fp .t-yellow { --a: #F2F4F8; --on: #0F1218; }
  .fp .t-coral { --a: var(--silver); --on: #0F1218; }
  .fp .t-mint { --a: var(--silver); --on: #0F1218; }
  .fp .t-blue { --a: var(--grey); --on: #0F1218; }
  .fp .t-ink { --a: #fff; --on: #0F1218; }
  .fp .t-accent { --a: var(--accent); --on: #04140D; }

  /* ambient background that follows the pointer */
  .fp .aurora { position: fixed; inset: 0; z-index: -1; pointer-events: none;
    background:
      radial-gradient(600px circle at var(--mx) var(--my), rgba(255,255,255,.09), transparent 60%),
      radial-gradient(900px circle at 85% 8%, rgba(140,245,203,.07), transparent 60%),
      radial-gradient(800px circle at 5% 70%, rgba(196,201,211,.05), transparent 60%);
  }
  .fp .grid-bg { position: absolute; inset: 0 0 auto 0; height: 100vh; z-index: -1; pointer-events: none; opacity: 1;
    background-image: linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px);
    background-size: 64px 64px; mask-image: radial-gradient(ellipse at 50% 0%, #000 20%, transparent 70%); -webkit-mask-image: radial-gradient(ellipse at 50% 0%, #000 20%, transparent 70%); }

  /* NAV */
  .fp .nav { position: sticky; top: 0; z-index: 50; background: rgba(5,6,10,.72); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border-bottom: 1px solid var(--line); }
  .fp .nav-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .8rem 0; }
  .fp .brand { font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 1.3rem; letter-spacing: -.04em; display: flex; align-items: center; gap: .55rem; }
  .fp .brand i { width: 14px; height: 14px; border-radius: 4px; background: conic-gradient(#fff, var(--silver), var(--accent), var(--grey), #fff); animation: fp-spin 6s linear infinite; }
  @keyframes fp-spin { to { transform: rotate(360deg); } }
  .fp .nav-links { display: flex; gap: .3rem; padding: .3rem; border-radius: 999px; border: 1px solid var(--line); background: rgba(255,255,255,.03); font-size: .9rem; font-weight: 500; }
  .fp .nav-links a { padding: .35rem 1rem; border-radius: 999px; color: var(--fg-2); transition: background .3s var(--ease), color .3s; }
  .fp .nav-links a:hover { color: var(--fg); }
  .fp .nav-links a.active { background: var(--fg); color: var(--bg); }
  .fp .nav-scroll { display: none; }
  .fp .progress { position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: linear-gradient(90deg, var(--silver), var(--accent)); transform-origin: left; transform: scaleX(var(--p, 0)); }

  .fp .btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: .75rem 1.5rem; border-radius: 999px; font-weight: 600; font-size: .95rem; border: 1px solid transparent; transition: transform .35s var(--ease), box-shadow .3s; transform: translate(var(--tx,0px), var(--ty,0px)); }
  .fp .btn-blue { background: var(--accent); color: #04140D; }
  .fp .btn-white { background: #fff; color: #0F1218; }
  .fp .btn-line { border-color: rgba(255,255,255,.35); color: var(--fg); }
  .fp .btn-line:hover { background: rgba(255,255,255,.08); }
  .fp .nav .btn { min-height: 40px; padding: .4rem 1.1rem; }

  /* HERO */
  .fp .hero { padding-top: clamp(2rem, 4vw, 3.5rem); }
  .fp .hero-grid { display: grid; grid-template-columns: minmax(0,1.2fr) minmax(0,.8fr); gap: clamp(2rem,5vw,4.5rem); align-items: center; }
  .fp h1 { font-weight: 800; font-size: clamp(3rem, 12vw, 7.4rem); line-height: .94; letter-spacing: -.055em; }
  .fp h1 .line { display: block; overflow: hidden; padding-bottom: .08em; }
  .fp h1 .ch { display: inline-block; transform: translateY(0); }
  .fp.motion h1 .ch { transform: translateY(115%) rotate(6deg); animation: fp-rise 1s var(--ease) forwards; animation-delay: calc(var(--i) * 45ms + 150ms); }
  @keyframes fp-rise { to { transform: none; } }
  .fp h1 .line:nth-child(2) { color: var(--silver); }
  .fp .role { margin-top: 1.4rem; font-family: "Bricolage Grotesque", sans-serif; font-weight: 700; font-size: clamp(1.3rem, 2.6vw, 2rem); letter-spacing: -.03em; }
  .fp .role b { background: var(--accent); color: #04140D; padding: .05em .4em; border-radius: 10px; white-space: nowrap; }
  .fp .bio { margin-top: 1.1rem; max-width: 36rem; color: var(--fg-2); font-size: clamp(1rem, 1.5vw, 1.12rem); }
  .fp .hero-cta { display: flex; flex-wrap: wrap; gap: .7rem; margin-top: 1.8rem; }
  .fp.motion .fade { opacity: 0; animation: fp-fade 1s var(--ease) forwards; animation-delay: var(--d, .6s); }
  @keyframes fp-fade { from { opacity: 0; translate: 0 18px; filter: blur(6px); } to { opacity: 1; translate: 0 0; filter: none; } }

  .fp .photo-stack { position: relative; width: min(100%, 420px); justify-self: end; perspective: 1000px; }
  .fp .photo { position: relative; aspect-ratio: 4/5; border-radius: 32px; overflow: hidden; background: linear-gradient(160deg, #2a2f3a, #0b0d12); display: grid; place-items: center;
    transform: rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)); transition: transform .5s var(--ease); transform-style: preserve-3d; border: 1px solid rgba(255,255,255,.18);  }
  .fp .photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .fp .photo span { font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: clamp(2.4rem, 8vw, 4rem); color: rgba(255,255,255,.9); }
  .fp .glare { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle at var(--gx,50%) var(--gy,0%), rgba(255,255,255,.28), transparent 55%); mix-blend-mode: soft-light; }
  .fp .orbit { position: absolute; inset: -7% -7% auto auto; width: 30%; aspect-ratio: 1; border-radius: 50%; border: 1px dashed rgba(255,236,170,.45); animation: fp-spin 18s linear infinite; pointer-events: none; }
  .fp .orbit::after { content: ""; position: absolute; top: -6px; left: 50%; width: 12px; height: 12px; border-radius: 50%; background: #FFF1B8; box-shadow: 0 0 8px rgba(255,241,184,.7); }

  .fp .now { margin-top: clamp(2.5rem,5vw,4rem); display: grid; grid-template-columns: 1.1fr 1fr; gap: .8rem; }
  .fp .legend { margin-top: 1.4rem; display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; font-size: .85rem; color: var(--fg-2); }
  .fp .legend b { font-weight: 600; color: var(--fg); margin-right: .4rem; }

  /* shared glass card with accent */
  .fp .card { position: relative; border-radius: 24px; border: 1px solid color-mix(in srgb, var(--a, #fff) 38%, transparent); transition: border-color .4s; background: rgba(255,255,255,.04); overflow: hidden; }
  .fp .card:hover { border-color: var(--a, #fff); }
  .fp .card::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .4s; background: radial-gradient(420px circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.05), transparent 60%); }
  .fp .card:hover::after { opacity: 1; }
  .fp .now-card { padding: clamp(1.4rem,3vw,2.2rem); min-height: 180px; }
  .fp .now-card small { font-size: .85rem; font-weight: 600; color: var(--fg-3); }
  .fp .now-card h2 { margin-top: .5rem; font-size: clamp(1.7rem, 3.4vw, 2.7rem); }
  .fp .now-card p { margin-top: .5rem; color: var(--fg-2); }
  .fp .pill { display: inline-flex; padding: .35rem .8rem; border-radius: 999px; font-weight: 500; background: color-mix(in srgb, var(--a) 16%, transparent); border: 1px solid color-mix(in srgb, var(--a) 55%, transparent); color: var(--fg); }

  /* marquee */
  .fp .marquee { overflow: hidden; border-block: 1px solid var(--line); padding: 1rem 0; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
  .fp .marquee-track { display: flex; width: max-content; gap: 2.5rem; animation: fp-marq 36s linear infinite; font-family: "Bricolage Grotesque", sans-serif; font-weight: 700; font-size: clamp(1.4rem, 3vw, 2.2rem); letter-spacing: -.03em; color: var(--fg-3); }
  .fp .marquee-track span { display: inline-flex; align-items: center; gap: 2.5rem; white-space: nowrap; }
  .fp .marquee-track span::after { content: ""; width: 10px; height: 10px; border-radius: 3px; background: var(--c); }
  .fp .marquee:hover .marquee-track { animation-play-state: paused; }
  @keyframes fp-marq { to { transform: translateX(-50%); } }

  /* section head */
  .fp .head { display: grid; grid-template-columns: minmax(0,1.3fr) minmax(0,1fr); gap: 2rem; align-items: end; margin-bottom: clamp(1.5rem,3.5vw,2.5rem); }
  .fp .head h2 { font-size: clamp(2.2rem, 5.4vw, 4.4rem); font-weight: 800; }
  .fp .head p { color: var(--fg-2); max-width: 32rem; justify-self: end; }
  .fp .mask { clip-path: inset(0 0 100% 0); transition: clip-path 1.1s var(--ease); }
  .fp .mask.in { clip-path: inset(-10% 0 -10% 0); }

  /* timeline with drawing rail */
  .fp .group + .group { margin-top: clamp(2rem,4vw,3rem); }
  .fp .sub { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .4rem 1rem; margin-bottom: 1.4rem; padding-bottom: .9rem; border-bottom: 1px solid var(--line); font-size: clamp(1.4rem, 2.6vw, 2rem); }
  .fp .sub span { font-family: "Inter", sans-serif; font-size: .85rem; font-weight: 500; letter-spacing: 0; color: var(--fg-3); }
  .fp .tl { position: relative; display: grid; gap: .9rem; padding-left: 0; }
  .fp .tl-row { display: grid; grid-template-columns: 150px minmax(0,1fr); gap: 1.4rem; position: relative; }
  .fp .tl-date { padding-top: 1.5rem; text-align: right; padding-right: 1.4rem; }
  .fp .tl-date strong { display: block; font-family: "Bricolage Grotesque", sans-serif; font-size: 1.6rem; letter-spacing: -.03em; line-height: 1; }
  .fp .tl-date span { display: block; margin-top: .35rem; color: var(--fg-3); font-size: .82rem; }
  .fp .tl-row::before { content: ""; position: absolute; left: 150px; top: 0; bottom: -.9rem; width: 2px; background: var(--line); transform-origin: top; transform: scaleY(0); transition: transform 1.1s var(--ease); margin-left: -.7rem; }
  .fp .tl-row.in::before { transform: scaleY(1); }
  .fp .tl-row:last-child::before { bottom: 0; }
  .fp .tl-row::after { content: ""; position: absolute; left: 150px; top: 1.75rem; width: 12px; height: 12px; margin-left: calc(-.7rem - 5px); border-radius: 50%; background: var(--a); transform: scale(0); transition: transform .6s var(--ease) .3s; }
  .fp .tl-row.in::after { transform: scale(1); }
  @keyframes fp-ping { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--a) 70%, transparent); } 100% { box-shadow: 0 0 0 16px transparent; } }
  .fp .tl-card { padding: 1.6rem 1.7rem 1.5rem; display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 1rem 2rem; align-items: start; }
  .fp .tl-card h3 { font-size: clamp(1.3rem, 2.2vw, 1.75rem); }
  .fp .tl-card .org { margin-top: .35rem; font-weight: 500; color: var(--a); }
  .fp .tl-card p { margin-top: .7rem; color: var(--fg-2); max-width: 38rem; font-size: .96rem; }
  .fp .tag { display: inline-block; padding: .3rem .75rem; border-radius: 999px; background: var(--a); color: var(--on); font-size: .75rem; font-weight: 600; white-space: nowrap; }

  /* BUILD */
  .fp .build { display: grid; grid-template-columns: minmax(0,1.15fr) minmax(0,.85fr); gap: .8rem; }
  .fp .big { padding: clamp(1.8rem,4vw,3rem); display: flex; flex-direction: column; justify-content: space-between; gap: 2.5rem; min-height: 320px; background: linear-gradient(150deg, #1d222c, #07080c); border-color: var(--accent); }
    .fp .big h3 { font-size: clamp(2rem,4.2vw,3.6rem); }
  .fp .big p { margin-top: 1rem; max-width: 32rem; opacity: .9; font-size: 1.05rem; }
  .fp .svc { display: grid; gap: .8rem; }
  .fp .svc-item { padding: 1.6rem 1.7rem; }
  .fp .svc-item h3 { font-size: 1.35rem; }
  .fp .svc-item p { margin-top: .4rem; color: var(--fg-2); font-size: .95rem; }
  .fp .work { margin-top: .8rem; display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: .8rem; perspective: 1200px; }
  .fp .work-card { padding: 1.7rem 1.6rem 1.6rem; min-height: 240px; display: flex; flex-direction: column; justify-content: space-between; gap: 1.5rem; }
  .fp a.work-card { display: flex; color: inherit; cursor: pointer; }
  .fp .work-foot { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
  .fp .go { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--line); font-size: 1.1rem; transition: background .3s var(--ease), color .3s, transform .4s var(--ease); }
  .fp a.work-card:hover .go { background: #fff; color: #0F1218; transform: translate(3px,-3px); }
  .fp .work-card h3 { font-size: 1.5rem; }
  .fp .work-card p { margin-top: .5rem; color: var(--fg-2); font-size: .94rem; }
  .fp [data-tilt] { transform: rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)); transition: transform .5s var(--ease); }
  .fp [data-tilt].live { transition: transform .08s linear; }

  /* EDGE */
  .fp .edge { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: .8rem; }
  .fp .edge-tile { padding: 1.7rem 1.5rem 1.5rem; min-height: 190px; display: flex; flex-direction: column; justify-content: space-between; gap: 1.2rem; }
  .fp .edge-tile h3 { font-size: 1.7rem; }
  .fp .edge-tile p { font-size: .94rem; color: var(--fg-2); }
  .fp .edge-base { margin-top: .8rem; padding: 1.3rem 1.7rem; display: flex; flex-wrap: wrap; gap: .4rem 1.5rem; align-items: center; justify-content: space-between; }
  .fp .edge-base b { font-family: "Bricolage Grotesque", sans-serif; font-size: 1.3rem; letter-spacing: -.02em; }
  .fp .edge-base span { color: var(--fg-2); }

  /* staggered reveal (only used for cards) */
  .fp.motion [data-r] { opacity: 0; translate: 0 36px; scale: .97; filter: blur(6px); transition: opacity .9s var(--ease), translate .9s var(--ease), scale .9s var(--ease), filter .9s var(--ease); transition-delay: var(--d, 0s); }
  .fp.motion [data-r].in { opacity: 1; translate: 0 0; scale: 1; filter: none; }

  /* CONTACT */
  .fp .contact { border-radius: 36px; padding: clamp(2rem,6vw,4.5rem); display: grid; grid-template-columns: minmax(0,1.3fr) minmax(0,.7fr); gap: 2.5rem; align-items: end; position: relative; overflow: hidden;
    background: linear-gradient(120deg, #0a0c11, #1c212b 55%, #0a0c11); background-size: 200% 200%; animation: fp-grad 12s ease-in-out infinite alternate; color: #fff; border: 1px solid var(--accent); }
  @keyframes fp-grad { to { background-position: 100% 50%; } }
  .fp .contact h2 { font-size: clamp(2.4rem, 6.4vw, 5.4rem); font-weight: 800; letter-spacing: -.05em; line-height: .95; }
  .fp .contact p { margin-top: 1.2rem; max-width: 30rem; opacity: .92; }
  .fp .contact-actions { display: grid; gap: .7rem; }
  .fp .btn-ink { background: #0F1218; color: #fff; }
  .fp footer { padding: 1.8rem 0 2.6rem; border-top: 1px solid var(--line); color: var(--fg-3); font-size: .85rem; }
  .fp .foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }

  @media (max-width: 980px) {
    .fp .hero-grid, .fp .build, .fp .contact, .fp .head { grid-template-columns: 1fr; }
    .fp .head p { justify-self: start; }
    .fp .photo-stack { justify-self: start; width: min(100%, 360px); }
    .fp .edge { grid-template-columns: repeat(2, minmax(0,1fr)); }
    .fp .work { grid-template-columns: 1fr; }
    .fp .work-card { min-height: 0; }
  }
  @media (max-width: 760px) {
    .fp .nav-links { display: none; }
    .fp .nav-scroll { display: flex; gap: .4rem; overflow-x: auto; padding: 0 0 .7rem; scrollbar-width: none; }
    .fp .nav-scroll::-webkit-scrollbar { display: none; }
    .fp .nav-scroll a { flex: 0 0 auto; padding: .4rem .9rem; border-radius: 999px; border: 1px solid var(--line); font-size: .85rem; font-weight: 500; }
    .fp .nav-scroll a.active { background: var(--fg); color: var(--bg); }
    .fp .now { grid-template-columns: 1fr; }
    .fp .tl-row { grid-template-columns: 1fr; gap: .4rem; padding-left: 1.4rem; }
    .fp .tl-row::before { left: 0; margin-left: 0; }
    .fp .tl-row::after { left: 0; margin-left: -5px; top: .5rem; }
    .fp .tl-date { padding: 0; text-align: left; display: flex; align-items: baseline; gap: .8rem; }
    .fp .tl-date span { margin-top: 0; }
    .fp .tl-card { grid-template-columns: 1fr; padding: 1.3rem; }
  }
  @media (max-width: 520px) {
    .fp .wrap { width: calc(100% - 2rem); }
    .fp .edge { grid-template-columns: 1fr; }
    .fp .edge-tile { min-height: 0; }
    .fp .hero-cta .btn { width: 100%; }
  }
  @media (prefers-reduced-motion: reduce) {
    .fp .progress, .fp .orbit, .fp .marquee-track, .fp .contact, .fp .brand i { animation: none; }
    .fp .mask { clip-path: none; }
  }
`;

const clamp = (v: number, a: number, b: number): number => Math.min(b, Math.max(a, v));
const reducedNow = (): boolean => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => typeof window !== "undefined" && reducedNow());
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/** One effects hook: reveal on scroll, scroll progress, pointer spotlight, 3D tilt + glare, magnetic buttons. */
function useEffects(
  rootRef: React.RefObject<HTMLDivElement | null>,
  barRef: React.RefObject<HTMLDivElement | null>,
  motion: boolean
): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-r], .mask, .tl-row"));
    if (!motion) {
      targets.forEach((el) => el.classList.add("in"));
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { (e.target as HTMLElement).classList.add("in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );
    if (motion) targets.forEach((el) => io.observe(el));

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

    const onMove = (ev: PointerEvent) => {
      if (!motion || ev.pointerType === "touch") return;
      root.style.setProperty("--mx", `${ev.clientX}px`);
      root.style.setProperty("--my", `${ev.clientY}px`);

      const path = ev.composedPath() as HTMLElement[];
      const tilt = path.find((n) => n instanceof HTMLElement && n.hasAttribute?.("data-tilt")) as HTMLElement | undefined;
      const mag = path.find((n) => n instanceof HTMLElement && n.hasAttribute?.("data-mag")) as HTMLElement | undefined;

      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width;
        const py = (ev.clientY - r.top) / r.height;
        const k = Number(tilt.dataset.tilt) || 8;
        tilt.classList.add("live");
        tilt.style.setProperty("--ry", `${((px - 0.5) * k * 2).toFixed(2)}deg`);
        tilt.style.setProperty("--rx", `${((0.5 - py) * k * 2).toFixed(2)}deg`);
        tilt.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        tilt.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      }
      if (mag) {
        const r = mag.getBoundingClientRect();
        mag.style.setProperty("--tx", `${((ev.clientX - (r.left + r.width / 2)) * 0.25).toFixed(1)}px`);
        mag.style.setProperty("--ty", `${((ev.clientY - (r.top + r.height / 2)) * 0.35).toFixed(1)}px`);
      }
    };
    const resetAll = () => {
      root.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        el.classList.remove("live");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
      root.querySelectorAll<HTMLElement>("[data-mag]").forEach((el) => {
        el.style.setProperty("--tx", "0px");
        el.style.setProperty("--ty", "0px");
      });
    };
    const onLeave = (ev: PointerEvent) => {
      const el = ev.target as HTMLElement;
      if (el.hasAttribute?.("data-tilt")) { el.classList.remove("live"); el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); }
      if (el.hasAttribute?.("data-mag")) { el.style.setProperty("--tx", "0px"); el.style.setProperty("--ty", "0px"); }
    };
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerout", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerout", onLeave);
      resetAll();
    };
  }, [rootRef, barRef, motion]);
}

function useActiveSection(ids: string[], rootRef: React.RefObject<HTMLElement | null>): string {
  const [active, setActive] = useState("");
  const key = ids.join("|");
  useEffect(() => {
    const scope = rootRef.current;
    const targets = key.split("|")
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

function scrollToId(id: string, scope?: ParentNode): void {
  if (id === "top") { window.scrollTo({ top: 0, behavior: reducedNow() ? "auto" : "smooth" }); return; }
  const el = scope?.querySelector<HTMLElement>(`#${id}`) ?? document.getElementById(id);
  el?.scrollIntoView({ behavior: reducedNow() ? "auto" : "smooth", block: "start" });
}

function AnchorLink({ id, className, children, current, mag }: { id: string; className?: string; children: React.ReactNode; current?: boolean; mag?: boolean }) {
  return (
    <a
      href={`#${id}`}
      className={className}
      data-mag={mag ? "" : undefined}
      aria-current={current ? "true" : undefined}
      onClick={(e) => { e.preventDefault(); scrollToId(id, e.currentTarget.getRootNode() as ParentNode); }}
    >
      {children}
    </a>
  );
}

function SplitLine({ text, offset }: { text: string; offset: number }) {
  return (
    <span className="line" aria-hidden="true">
      {Array.from(text).map((c, i) => (
        <span className="ch" key={i} style={{ ["--i" as string]: offset + i } as React.CSSProperties}>{c}</span>
      ))}
    </span>
  );
}

function TimelineRow({ entry }: { entry: Entry }) {
  return (
    <li className={`tl-row ${entry.title === "Founder" ? "t-accent" : `t-${entry.tone}`}`}>
      <div className="tl-date">
        <strong>{entry.year}</strong>
        <span>{entry.span}</span>
      </div>
      <article className="card tl-card" data-tilt="2.5">
        <div>
          <h3>{entry.title}</h3>
          <div className="org">{entry.org}</div>
          <p>{entry.text}</p>
        </div>
        <span className="tag">{entry.tag}</span>
      </article>
    </li>
  );
}

function SectionHead({ id, title, text }: { id: string; title: string; text: string }) {
  return (
    <div className="head">
      <h2 id={id} className="mask">{title}</h2>
      <p data-r>{text}</p>
    </div>
  );
}

function FounderPortfolioContent(): React.JSX.Element {
  const reduced = useReducedMotion();
  const motion = !reduced;
  const rootRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const stripRef = useRef<HTMLElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffects(rootRef, barRef, motion);
  const active = useActiveSection(NAV_LINKS.map((l) => l.id), rootRef);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip || !active) return;
    const link = strip.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (!link) return;
    strip.scrollTo({ left: link.offsetLeft - strip.clientWidth / 2 + link.clientWidth / 2, behavior: reducedNow() ? "auto" : "smooth" });
  }, [active]);

  const marquee = [...DOMAINS, ...DOMAINS, ...DOMAINS, ...DOMAINS];
  const colors: Record<string, string> = { yellow: "#F2F4F8", coral: "#C4C9D3", mint: "#8CF5CB", blue: "#8B92A0" };

  return (
    <div ref={rootRef} className={`fp ${motion ? "motion" : ""}`}>
      <style>{CSS}</style>
      <div className="aurora" aria-hidden="true" />

      <header className="nav">
        <div ref={barRef} className="progress" aria-hidden="true" />
        <div className="wrap">
          <div className="nav-row">
            <AnchorLink id="top" className="brand"><i />{PROFILE.name}</AnchorLink>
            <nav className="nav-links" aria-label="Primary">
              {NAV_LINKS.map((l) => (
                <AnchorLink key={l.id} id={l.id} className={active === l.id ? "active" : ""} current={active === l.id}>{l.label}</AnchorLink>
              ))}
            </nav>
            <a className="btn btn-blue" data-mag href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">Connect</a>
          </div>
          <nav ref={stripRef} className="nav-scroll" aria-label="Sections">
            {NAV_LINKS.map((l) => (
              <AnchorLink key={l.id} id={l.id} className={active === l.id ? "active" : ""} current={active === l.id}>{l.label}</AnchorLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-label="Introduction">
          <div className="grid-bg" aria-hidden="true" />
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <h1 aria-label={PROFILE.name}>
                  <SplitLine text={PROFILE.firstName} offset={0} />
                  <SplitLine text={PROFILE.lastName} offset={PROFILE.firstName.length} />
                </h1>
                <p className="role fade" style={{ ["--d" as string]: "1.1s" } as React.CSSProperties}>
                  Founder, <b>Openroot Systems</b>
                </p>
                <p className="bio fade" style={{ ["--d" as string]: "1.25s" } as React.CSSProperties}>
                  I believe in building with purpose, turning ideas into things people can truly use. Through Openroot Systems, I’m creating, learning, and exploring better ways of doing things. Alongside this, I’m pursuing an MBA in Finance & Operations at the University of Calcutta. I’m still learning and building, but I believe meaningful work speaks for itself.
                </p>
                <div className="hero-cta fade" style={{ ["--d" as string]: "1.4s" } as React.CSSProperties}>
                  <a className="btn btn-blue" data-mag href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">Start a conversation</a>
                  <AnchorLink id="journey" className="btn btn-line" mag>See the journey</AnchorLink>
                </div>
              </div>

              <div className="photo-stack fade" style={{ ["--d" as string]: ".5s" } as React.CSSProperties}>
                <div className="orbit" aria-hidden="true" />
                <div className="photo" data-tilt="9">
                  {imgFailed ? (
                    <span aria-hidden="true">#comeonsom</span>
                  ) : (
                    <img src={PROFILE.portrait} alt={`Portrait of ${PROFILE.name}`} loading="eager" onError={() => setImgFailed(true)} />
                  )}
                  <div className="glare" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="now">
              <div className="card now-card t-accent" data-r data-tilt="3">
                <small>From March 2026</small>
                <h2>Founder, Openroot Systems</h2>
                <p>Fast Integrated Software Support and a Prompt Engineering Learning Platform, from Kolkata.</p>
              </div>
              <div className="card now-card t-ink" data-r data-tilt="3" style={{ ["--d" as string]: ".12s" } as React.CSSProperties}>
                <small>From July 2026</small>
                <h2>MBA, Finance &amp; Systems</h2>
                <p>University of Calcutta, Batch (2026-2028).</p>
              </div>
            </div>

            <div className="legend" aria-label="Working domains">
              <b>Working domains</b>
              {DOMAINS.map((d) => (<span key={d.label} className={`pill t-${d.tone}`}>{d.label}</span>))}
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((d, i) => (
              <span key={i} style={{ ["--c" as string]: colors[d.tone] } as React.CSSProperties}>{d.label}</span>
            ))}
          </div>
        </div>

        <section id="journey" aria-labelledby="journey-h">
          <div className="wrap">
            <SectionHead id="journey-h" title="From precision to product." text="A formal record of education, experience and achievements." />
            {GROUPS.map((group) => (
              <div className="group" key={group.title}>
                <h3 className="sub" data-r>{group.title}<span>Most recent first</span></h3>
                <ol className="tl">
                  {group.entries.map((entry) => (<TimelineRow key={`${entry.year}-${entry.title}`} entry={entry} />))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section id="build" aria-labelledby="build-h">
          <div className="wrap">
            <SectionHead id="build-h" title="What I build." text="Practical technology for businesses that need to be seen and to work properly online." />
            <div className="build">
              <div className="card big" data-r data-tilt="3">
                <div>
                  <h3>Openroot Systems</h3>
                  <p>Openroot Systems is the MSME-registered business I founded in March 2026. Openroot Systems is its independent product brand, delivering frontend web development, SEO and digital products.</p>
                </div>
                <div>
                  <a className="btn btn-white" data-mag href={PROFILE.website} target="_blank" rel="noreferrer">Visit openrootsystems.in</a>
                </div>
              </div>
              <div className="svc">
                {SERVICES.map((s, i) => (
                  <div className={`card svc-item t-${s.tone}`} data-r data-tilt="4" key={s.title} style={{ ["--d" as string]: `${0.1 + i * 0.12}s` } as React.CSSProperties}>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="work">
              {WORK.map((w, i) => (
                <a className={`card work-card t-${w.tone}`} href={w.href} target="_blank" rel="noopener noreferrer" aria-label={`${w.title}, ${w.tag} (opens in a new tab)`} data-r data-tilt="8" key={w.title} style={{ ["--d" as string]: `${i * 0.12}s` } as React.CSSProperties}>
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                  <span className="work-foot"><span className="tag">{w.tag}</span><span className="go" aria-hidden="true">↗</span></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="edge" aria-labelledby="edge-h">
          <div className="wrap">
            <SectionHead id="edge-h" title="The edge is the combination." text="A broader perspective creates a stronger way to understand problems, make decisions, and build what matters." />
            <div className="edge">
              {EDGE.map((e, i) => (
                <div className={`card edge-tile t-${e.tone}`} data-r data-tilt="6" key={e.title} style={{ ["--d" as string]: `${(i % 3) * 0.1}s` } as React.CSSProperties}>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                </div>
              ))}
            </div>
            <div className="card edge-base t-yellow" data-r>
              <b>Foundation: a strong character</b>
              <span>Empowering child and women education, and digitalizing small businesses with technology.</span>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-h">
          <div className="wrap">
            <div className="contact" data-r>
              <div>
                <h2 id="contact-h">{"Let's build something impactful together."}</h2>
                <p>Open to product collaboration and professional opportunities, on-site, hybrid or remote.</p>
              </div>
              <div className="contact-actions">
                <a className="btn btn-white" data-mag href={PROFILE.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a>
                <a className="btn btn-ink" data-mag href={PROFILE.website} target="_blank" rel="noreferrer">Visit Openroot Systems</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span>© 2026 {PROFILE.name} · Openroot Systems</span>
          <span>{PROFILE.location}</span>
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
    <div ref={hostRef} data-founder-profile-host style={{ display: "block", width: "100%", maxWidth: "none", minWidth: 0, margin: 0, padding: 0 }}>
      {shadowRoot ? createPortal(<FounderPortfolioContent />, shadowRoot) : null}
    </div>
  );
}