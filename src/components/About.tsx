import React from "react";
import { Link } from "react-router-dom";
import "./styles/About.css";

type Accent = "blue" | "mint" | "yellow" | "coral" | "violet" | "ink";

// ─── Data ─────────────────────────────────────────────────────────────────────

const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/comeonsom";

const FOCUS_AREAS: Array<{ label: string; accent: Accent }> = [
  { label: "Technology", accent: "blue" },
  { label: "AI", accent: "mint" },
  { label: "Financial Literacy", accent: "yellow" },
  { label: "MSME Enablement", accent: "coral" },
];

const IDEA_STEPS: Array<{ n: string; text: string; accent: Accent }> = [
  { n: "01", text: "Build useful systems", accent: "ink" },
  { n: "02", text: "Make learning practical", accent: "yellow" },
  { n: "03", text: "Remove barriers to growth", accent: "mint" },
];

const SOFTWARE_POINTS: Array<{
  n: string;
  title: string;
  text: string;
  accent: Accent;
}> = [
  {
    n: "01",
    title: "Business automation",
    text: "Reduce repetitive manual tasks and save time.",
    accent: "yellow",
  },
  {
    n: "02",
    title: "Custom applications and portals",
    text: "Built around the workflow instead of forcing the business to adapt to generic software.",
    accent: "mint",
  },
  {
    n: "03",
    title: "Practical, scalable architectures",
    text: "Grow with the business without unnecessary complexity.",
    accent: "coral",
  },
];

const MOTIVE_POINTS: Array<{ n: string; text: string; accent: Accent }> = [
  { n: "01", text: "Simple finance tools", accent: "blue" },
  { n: "02", text: "Powerful AI workflows", accent: "mint" },
  { n: "03", text: "In-depth practical classes", accent: "yellow" },
  { n: "04", text: "Digital systems for small businesses", accent: "violet" },
];

const USER_PATHWAYS: Array<{
  n: string;
  accent: Accent;
  title: string;
  sublabel: string;
  desc: string;
  cta: string;
  to: string;
}> = [
  {
    n: "01",
    accent: "coral",
    title: "Find Jobs & Career Resources",
    sublabel: "Openroot NewsLetter",
    desc: "Browse Central, State & PSU recruitment portals, exam links, and student academic sites.",
    cta: "Explore job resources →",
    to: "/softwares/newsletter",
  },
  {
    n: "02",
    accent: "yellow",
    title: "Learn & Build Skills",
    sublabel: "Openroot Training",
    desc: "Join practical, ad-free courses in Prompt Engineering and Financial Investing.",
    cta: "Browse courses →",
    to: "/softwares/openroot-training",
  },
  {
    n: "03",
    accent: "mint",
    title: "Explore Software & AI Tools",
    sublabel: "Software Hub",
    desc: "Use Travel Expense Manager, MAKAUT Grade Pro, Media Downloader, and Oblique AI.",
    cta: "Open Software Hub →",
    to: "/softwares",
  },
  {
    n: "04",
    accent: "blue",
    title: "Get Business Software Solutions",
    sublabel: "Openroot Services",
    desc: "Custom websites, web apps, desktop tools, and workflow automation for MSMEs.",
    cta: "View business services →",
    to: "/software-solutions",
  },
];

// ─── Small pieces ─────────────────────────────────────────────────────────────

function SectionHead({
  id,
  title,
  text,
}: {
  id: string;
  title: string;
  text: string;
}): React.JSX.Element {
  return (
    <div className="openrootSystems-about__head">
      <h2 id={id} className="openrootSystems-about__h2">
        {title}
      </h2>
      <p className="openrootSystems-about__text">{text}</p>
    </div>
  );
}

function Chip({
  accent,
  children,
}: {
  accent: Accent;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <li className={`openrootSystems-about__chip openrootSystems-about__chip--${accent}`}>
      {children}
    </li>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function About(): React.JSX.Element {
  return (
    <div className="openrootSystems-about">
      {/* HERO */}
      <section className="openrootSystems-about__hero" aria-labelledby="about-title">
        <div className="openrootSystems-about__container openrootSystems-about__hero-grid">
          <div className="openrootSystems-about__hero-copy">
            <span className="openrootSystems-about__label">About Openroot Systems</span>

            <h1 id="about-title" className="openrootSystems-about__h1">
              Built for people,
              <span>powered by purpose.</span>
            </h1>

            <p className="openrootSystems-about__lead">
              We build <strong>custom software solutions</strong> for MSMEs,
              Government Departments and Businesses. Beyond software,{" "}
              <strong>Openroot Systems</strong> is a platform for{" "}
              <strong>skill development and empowerment</strong>, helping
              students, working professionals and business owners become
              confident in using <strong>technology, AI and finance</strong>.
            </p>

            <ul className="openrootSystems-about__chips" aria-label="Openroot Systems focus areas">
              {FOCUS_AREAS.map((item) => (
                <Chip key={item.label} accent={item.accent}>
                  {item.label}
                </Chip>
              ))}
            </ul>
          </div>

          <div className="openrootSystems-about__hero-side">
            <div className="openrootSystems-about__idea">
              <span className="openrootSystems-about__label openrootSystems-about__label--on-color">
                The Openroot Systems idea
              </span>
              <p>
                Make technology approachable, affordable and genuinely helpful
                for people and small businesses.
              </p>
            </div>

            <div className="openrootSystems-about__steps">
              {IDEA_STEPS.map((step) => (
                <div
                  key={step.n}
                  className={`openrootSystems-about__step openrootSystems-about__step--${step.accent}`}
                >
                  <strong>{step.n}</strong>
                  <span>{step.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* USER PATHWAYS */}
      <section
        id="user-pathways"
        className="openrootSystems-about__section"
        aria-labelledby="pathways-title"
      >
        <div className="openrootSystems-about__container">
          <SectionHead
            id="pathways-title"
            title="What brings you to Openroot today?"
            text="Choose your goal below to jump straight to the right portal, tool, course, or service."
          />

          <div className="openrootSystems-about__pathways">
            {USER_PATHWAYS.map((pathway) => (
              <Link
                key={pathway.n}
                to={pathway.to}
                className="openrootSystems-about__pathway"
              >
                <div className="openrootSystems-about__pathway-top">
                  <span
                    className={`openrootSystems-about__marker openrootSystems-about__marker--${pathway.accent}`}
                  >
                    {pathway.n}
                  </span>
                  <span className="openrootSystems-about__pathway-sub">
                    {pathway.sublabel}
                  </span>
                </div>
                <h3 className="openrootSystems-about__h4">{pathway.title}</h3>
                <p className="openrootSystems-about__body">{pathway.desc}</p>
                <span className="openrootSystems-about__pathway-cta">
                  {pathway.cta}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OPENROOT SERVICES */}
      <section
        id="software-solutions"
        className="openrootSystems-about__section"
        aria-labelledby="software-title"
      >
        <div className="openrootSystems-about__container">
          <SectionHead
            id="software-title"
            title="Digital systems built around the business."
            text="We design and build custom digital tools, web apps and automation systems for micro and small enterprises that need strong online systems at practical, sustainable pricing."
          />

          <div className="openrootSystems-about__feature">
            <span className="openrootSystems-about__label openrootSystems-about__label--on-color">
              Openroot Services
            </span>
            <h3 className="openrootSystems-about__h3">
              Practical systems with long-term value.
            </h3>
            <p>
              Our work is aimed at businesses that often do not have access to
              expensive software, in-house tech teams or complex tools, but
              still need{" "}
              <strong>reliable, long-term digital systems</strong> to grow.
            </p>
          </div>

          <div className="openrootSystems-about__cells openrootSystems-about__cells--3">
            {SOFTWARE_POINTS.map((point) => (
              <article key={point.n} className="openrootSystems-about__cell">
                <span
                  className={`openrootSystems-about__marker openrootSystems-about__marker--${point.accent}`}
                >
                  {point.n}
                </span>
                <h4 className="openrootSystems-about__h4">{point.title}</h4>
                <p className="openrootSystems-about__body">{point.text}</p>
              </article>
            ))}
          </div>

          <div className="openrootSystems-about__strip openrootSystems-about__strip--blue">
            <span className="openrootSystems-about__label">The standard</span>
            <p>
              Every solution is meant to be{" "}
              <strong>understandable, maintainable and genuinely helpful</strong>
              , not just impressive on paper.
            </p>
          </div>
        </div>
      </section>

      {/* TRAINING AS A SERVICE */}
      <section
        id="training-as-a-service"
        className="openrootSystems-about__section"
        aria-labelledby="training-title"
      >
        <div className="openrootSystems-about__container">
          <SectionHead
            id="training-title"
            title="Learn skills that actually help."
            text="Openroot Training is our education platform: a prompt engineering and investing education initiative for students, beginners and MSMEs who want practical skills, not just theory."
          />

          <div className="openrootSystems-about__education">
            <div className="openrootSystems-about__lesson-lead">
              <span className="openrootSystems-about__label openrootSystems-about__label--on-color">
                Openroot Training
              </span>
              <h3 className="openrootSystems-about__h3">
                Practical knowledge without unnecessary barriers.
              </h3>
              <p>
                We believe high-quality, in-depth learning should not break the
                bank. Our programs are{" "}
                <strong>affordable, ad-free and transparent</strong>, with a
                deep focus on real-life application instead of textbook-style
                content.
              </p>

              <ul className="openrootSystems-about__chips">
                <Chip accent="yellow">Students</Chip>
                <Chip accent="mint">Working Professionals</Chip>
                <Chip accent="coral">Small Business Owners</Chip>
              </ul>
            </div>

            <div className="openrootSystems-about__courses">
              <article className="openrootSystems-about__course openrootSystems-about__course--blue">
                <span className="openrootSystems-about__course-n">01</span>
                <div>
                  <h3 className="openrootSystems-about__h3">Prompt Engineering</h3>
                  <p>
                    Learn how to design{" "}
                    <strong>AI workflows and automations</strong> that help with
                    content creation, data handling, business operations and
                    day-to-day productivity.
                  </p>
                </div>
              </article>

              <article className="openrootSystems-about__course openrootSystems-about__course--yellow">
                <span className="openrootSystems-about__course-n">02</span>
                <div>
                  <h3 className="openrootSystems-about__h3">Financial Investing</h3>
                  <p>
                    Understand{" "}
                    <strong>
                      wealth-building fundamentals, risk management and
                      long-term investing strategies
                    </strong>{" "}
                    so you can make confident financial decisions instead of
                    guessing or following hype.
                  </p>
                </div>
              </article>
            </div>
          </div>

          <div className="openrootSystems-about__strip openrootSystems-about__strip--mint">
            <span className="openrootSystems-about__label">The goal</span>
            <p>
              Make people <strong>future-ready</strong> by combining
              technology, financial literacy and practical skill-building in
              one place.
            </p>
          </div>
        </div>
      </section>

      {/* MOTIVE */}
      <section
        id="motive"
        className="openrootSystems-about__section"
        aria-labelledby="motive-title"
      >
        <div className="openrootSystems-about__container">
          <SectionHead
            id="motive-title"
            title="Open new roots of opportunity."
            text="Technology should be approachable, affordable and genuinely helpful for people and small businesses."
          />

          <div className="openrootSystems-about__motive">
            <div className="openrootSystems-about__motive-copy">
              <span className="openrootSystems-about__label openrootSystems-about__label--on-color">
                Our mission
              </span>
              <h3 className="openrootSystems-about__h3">
                Innovation should create independence, not another barrier.
              </h3>
              <p>
                Our goal is simple: make technology approachable, affordable and
                genuinely helpful for people and small businesses.
                Our aim is to{" "}
                <strong>
                  channelize new roots of innovation, opportunity and digital
                  independence
                </strong>{" "}
                for people and small businesses.
              </p>
              <p>
                Everyone deserves access to{" "}
                <strong>
                  smart technology, financial knowledge and future-ready skills
                </strong>
                , regardless of income, background or location.
              </p>
            </div>

            <div className="openrootSystems-about__cells openrootSystems-about__cells--list">
              {MOTIVE_POINTS.map((point) => (
                <div key={point.n} className="openrootSystems-about__row">
                  <span
                    className={`openrootSystems-about__marker openrootSystems-about__marker--${point.accent}`}
                  >
                    {point.n}
                  </span>
                  <strong>{point.text}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="openrootSystems-about__closing">
            <p>
              Whether through a simple finance tool, a powerful AI workflow or
              an in-depth class,{" "}
              <strong>Openroot Systems exists to remove barriers</strong> and make
              growth more achievable.
            </p>
            <p className="openrootSystems-about__closing-secondary">
              Thousands of individuals and businesses already rely on Openroot Systems
              to stay ahead, and we are just getting started.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="openrootSystems-about__cta" aria-labelledby="about-cta">
        <div className="openrootSystems-about__container">
          <div className="openrootSystems-about__cta-panel">
            <div>
              <span className="openrootSystems-about__label">Openroot Systems</span>
              <h2 id="about-cta" className="openrootSystems-about__h2">
                {"Let's grow together."}
              </h2>
              <p className="openrootSystems-about__text">
                Technology, AI, finance and practical learning, brought together
                to make growth more achievable.
              </p>
            </div>

            <div className="openrootSystems-about__cta-actions">
              <a
                className="openrootSystems-about__button openrootSystems-about__button--blue"
                href={FOUNDER_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect with founder
              </a>
              <Link
                className="openrootSystems-about__button openrootSystems-about__button--line"
                to="/software-solutions"
                onClick={() =>
                  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
                }
              >
                Explore solutions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
