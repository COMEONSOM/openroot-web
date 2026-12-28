import { CERTIFICATE_ISSUER_NAME, PARENT_BUSINESS_NAME } from "../config/brandConfig";

export interface FaqLink {
  label: string;
  to: string;
  external?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
  links?: FaqLink[];
}

export interface FaqCategory {
  id: string;
  title: string;
  description: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "general",
    title: "General About Openroot Systems",
    description: "Company overview, registration, and how the platform is organized.",
    items: [
      {
        id: "what-is-openroot",
        question: "What is Openroot Systems?",
        answer: [
          `${PARENT_BUSINESS_NAME} is an MSME-registered business (UDYAM-WB-14-0263034) based in Kolkata, West Bengal, India. It develops digital productivity software, AI tools, practical training programs, career resources, and custom software solutions.`,
        ],
        links: [
          { label: "Business & Brand Information", to: "/openroot-systems" },
          { label: "Founder Details", to: "/founder" },
        ],
      },
      {
        id: "official-website",
        question: "What is the official website of Openroot Systems?",
        answer: [
          "The official website is https://openrootsystems.in. All official software pages, training programs, certificate verification, and legal policies are hosted under this domain.",
        ],
      },
    ],
  },
  {
    id: "software",
    title: "Software & Applications",
    description: "Released applications, independent apps, and how to launch or download them.",
    items: [
      {
        id: "available-software",
        question: "What software and digital tools are available on Openroot Systems?",
        answer: [
          "You can browse all released software and utilities in the Software Hub, including Oblique AI, Coevas Terminal (Media Downloader), MAKAUT Grade Pro, Travel Expense Manager, Openroot G Drive Automation System (Chrome extension), Openroot Training, and the Government Job Updates & Resources Portal.",
        ],
        links: [{ label: "Browse Released Softwares", to: "/softwares" }],
      },
      {
        id: "independent-vs-internal",
        question: "Do all applications open inside this website or do some open separately?",
        answer: [
          "Some tools—such as MAKAUT Grade Pro, Travel Expense Manager, and Coevas Terminal web tools—run directly inside routes on openrootsystems.in. Independently deployed software such as Oblique AI is a separate web application launched externally from its software details page, while desktop utilities like Coevas Terminal provide Windows installer downloads from GitHub Releases.",
        ],
        links: [
          { label: "Oblique AI Details", to: "/softwares/oblique-ai" },
          { label: "Coevas Terminal Details", to: "/softwares/coevas-terminal" },
        ],
      },
      {
        id: "login-required",
        question: "Which tools require signing in before use?",
        answer: [
          "Interactive tools and portals—including the Government Job Updates & Resources Portal, Coevas Terminal web interface, MAKAUT Grade Pro, Travel Expense Manager, Openroot Training, and the G Drive Extension guide—require signing in via the User Login page. Public information pages, software overview pages, certificate verification, and legal documents are accessible without logging in.",
        ],
        links: [{ label: "User Login", to: "/login" }],
      },
    ],
  },
  {
    id: "courses-careers",
    title: "Courses, Training & Career Resources",
    description: "Openroot Training enrollment, certificates, payments, and career portals.",
    items: [
      {
        id: "course-certificate",
        question: "Will I receive a certificate after completing the course?",
        answer: [
          `A course-completion certificate is provided for eligible programs. Certificates are issued by ${CERTIFICATE_ISSUER_NAME} through the Openroot Systems platform.`,
        ],
        links: [{ label: "Verify Certificate", to: "/certificate-verification" }],
      },
      {
        id: "certificate-value",
        question: "What is the value of this certificate?",
        answer: [
          `Certificates are issued by ${CERTIFICATE_ISSUER_NAME} for eligible Openroot Systems programs. They document course completion and are not presented as government-recognized or accredited qualifications.`,
        ],
      },
      {
        id: "how-to-take-course",
        question: "How to take a course in Openroot Systems?",
        answer: [
          "Go to Released Softwares → Openroot Training (or navigate directly to the Openroot Training portal after signing in) to browse available courses and enroll.",
        ],
        links: [
          { label: "Released Softwares", to: "/softwares" },
          { label: "Openroot Training", to: "/openroot-training" },
        ],
      },
      {
        id: "how-to-make-payment",
        question: "How to make payment?",
        answer: ["Complete payment from the course page."],
      },
      {
        id: "direct-payment-help",
        question: "Can I contact directly for payment help?",
        answer: ["Yes. Use WhatsApp support."],
        links: [
          {
            label: "WhatsApp Support",
            to: "https://wa.me/917866049865",
            external: true,
          },
        ],
      },
      {
        id: "course-duration-structure",
        question: "Course duration & structure?",
        answer: ["1 month • 8 classes • practical based."],
      },
      {
        id: "recordings-and-notes",
        question: "Do I get recordings & notes?",
        answer: ["Yes. Lifetime access provided."],
      },
      {
        id: "course-problems",
        question: "What if I face problems during course?",
        answer: ["Continuous support is provided."],
      },
      {
        id: "job-updates-portal",
        question: "Where can I find government job updates and exam resources?",
        answer: [
          "Curated government job updates, PSU recruitment notices, and competitive exam resources are available in the Government Job Updates & Resources Portal (requires user sign-in).",
        ],
        links: [{ label: "Open Job Updates Portal", to: "/newsletter" }],
      },
    ],
  },
  {
    id: "business-solutions",
    title: "Business Solutions & Custom Development",
    description: "Custom software, business automation, and project pricing.",
    items: [
      {
        id: "contact-software-dev",
        question: "How to contact for software development?",
        answer: [
          "Use WhatsApp from the contact section or visit the Software Solutions page to discuss custom software, web applications, or business automation requirements.",
        ],
        links: [
          { label: "Software Solutions", to: "/software-solutions" },
          {
            label: "Contact via WhatsApp",
            to: "https://wa.me/917866049865",
            external: true,
          },
        ],
      },
      {
        id: "how-pricing-decided",
        question: "How is pricing decided?",
        answer: ["Depends on requirements and features."],
      },
      {
        id: "is-pricing-affordable",
        question: "Is pricing affordable?",
        answer: ["Yes. Competitive custom pricing."],
      },
    ],
  },
  {
    id: "policies-support",
    title: "Policies, Legal & Technical Support",
    description: "Official terms, privacy policy, software licenses, and issue reporting.",
    items: [
      {
        id: "issue-not-listed",
        question: "What if my issue is not listed?",
        answer: ["Contact us directly via email or WhatsApp support."],
        links: [
          { label: "Email Support", to: "mailto:connect.openroot@gmail.com", external: true },
          {
            label: "WhatsApp Support",
            to: "https://wa.me/917866049865",
            external: true,
          },
        ],
      },
      {
        id: "report-website-problems",
        question: "How to report website problems?",
        answer: ["Send screenshots/details via WhatsApp."],
        links: [
          {
            label: "Report via WhatsApp",
            to: "https://wa.me/917866049865",
            external: true,
          },
        ],
      },
      {
        id: "legal-documents",
        question: "Where can I read Openroot Systems legal policies and software licenses?",
        answer: [
          "All official legal documents—including Terms & Conditions, Privacy Policy, Coevas Terminal Software License, Coevas Terms of Use, and G Drive Extension Support—are published as standalone pages.",
        ],
        links: [
          { label: "Terms & Conditions", to: "/terms" },
          { label: "Privacy Policy", to: "/privacy-policy" },
          { label: "Coevas Software License", to: "/license" },
          { label: "Coevas Terms of Use", to: "/coevas-terms" },
          { label: "G Drive Extension Support", to: "/support" },
        ],
      },
    ],
  },
];

export const TOTAL_FAQ_COUNT = FAQ_CATEGORIES.reduce(
  (sum, category) => sum + category.items.length,
  0
);
