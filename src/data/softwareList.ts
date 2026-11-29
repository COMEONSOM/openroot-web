import { Software } from "../types/software";

const CLOUD = "https://res.cloudinary.com/dydh05l1u/video/upload";  // aryan cloudinary account for hosting software demo videos

// Get-ChildItem *.mp4 | ForEach-Object {ffmpeg -i "$($_.Name)" -vcodec libx264 -crf 23 -preset medium -pix_fmt yuv420p -movflags +faststart -vf "scale=1280:-2" -acodec aac -b:a 128k "compressed_$($_.Name)"} 

export const softwareList: Software[] = [

  {
    name: "NewsLetter",
    shortName: "NewsLetter",
    slug: "newsletter",
    url: "/newsletter",
    video: `${CLOUD}/resource-hub-demo_rlkmkr.mp4`,
    description: "A curated collection of important websites, tools and job updates for students and learners.",
    seoTitle: "Govt. Websites & Job Updates for Students and Job Seekers | Openroot Systems",
    seoDescription: "Find latest job updates, student resources, useful websites and productivity tools in one organized platform by Openroot Systems.",
    category: "Resource Platform",
    badgeText: "JOB NOTICE"
  },

  {
    name: "Openroot Training",
    shortName: "Training",
    slug: "openroot-training",
    url: "/openroot-training",
    video: `${CLOUD}/openroot-training-demo_pbjffx.mp4`,
    description: "Online learning platform providing training in prompt engineering, financial literacy and productivity skills.",
    seoTitle: "Openroot Training – Learn AI, Finance & Productivity Skills",
    seoDescription: "Join Openroot Training to learn prompt engineering, financial literacy and real-world productivity skills with practical training.",
    category: "Education Platform",
    badgeText: "ADMISSION OPEN"
  },

  {
    name: "Nior AI",
    shortName: "Nior AI",
    slug: "nior-ai",
    url: "https://openroot-time-ai-module.web.app/",
    video: `${CLOUD}/nior-ai-demo_higyoa.mp4`,
    description: "Nior AI is an independent financial assistant product by Openroot Systems for calculations, investment insights and decision support.",
    seoTitle: "Nior AI by Openroot Systems – Financial AI Assistant",
    seoDescription: "Nior AI by Openroot Systems supports financial calculations, investment insights and AI-guided decision-making.",
    category: "AI Tool",
  },

  {
    name: "Travel Expense Manager",
    shortName: "Travel Manager",
    slug: "travel-expense-manager",
    url: "/travel-expense-manager",
    video: `${CLOUD}/travel-expense-manager-demo_yg1yif.mp4`,
    description: "Track group travel expenses and automatically calculate who owes whom during trips.",
    seoTitle: "Travel Expense Manager | Split Trip Expenses Easily",
    seoDescription: "Manage and split group travel expenses easily. Track spending, calculate balances and simplify trip budgeting with Openroot Systems Travel Expense Manager.",
    category: "Finance Utility",
  },

  {
    name: "YT Video Downloader",
    shortName: "Coevas",
    slug: "coevas-terminal",
    url: "/coevas-terminal",
    video: `${CLOUD}/coevas-demo_fidh0m.mp4`,
    description: "Download video/audio/posts instantly from multiple platforms including YouTube, Instagram, Facebook, Threads.",
    seoTitle: "Coevas Terminal – Download Videos & Audio Easily",
    seoDescription: "Download videos and audio from multiple platforms using Coevas Terminal, a lightweight desktop tool by Openroot Systems.",
    category: "Media Utility",
  },

  {
    name: "Makaut GradeCalculator",
    shortName: "makaut",
    slug: "makaut-grade-pro",
    url: "/makaut-grade-pro",
    video: `${CLOUD}/makaut-calculator-demo_uwyfuj.mp4`,
    description: "Grade and Percentage Calculator for MAKAUT students to easily calculate their GPA and percentage based on their marks.",
    seoTitle: "MAKAUT GPA to Percentage Calculator | Openroot Systems Tool",
    seoDescription: "Convert GPA to percentage easily with Openroot Systems MAKAUT calculator. Supports SGPA, CGPA, DGPA with accurate results.",
    category: "Education Platform",
  },

  {
  name: "Openroot G Drive Automation System",
  shortName: "Openroot G Drive Automation",
  slug: "gdrive-web-extension",
  url: "/gdrive-web-extension",
  video: `${CLOUD}/compressed_gdriveautomation_cbsmjs.mp4`,
  description:
    "The independent Openroot Systems Chrome extension for automating file organization in Google Drive.",
  seoTitle: "Openroot G Drive Automation System | Chrome Extension",
  seoDescription:
    "Install and use the Openroot G Drive Automation System Chrome extension to organize and rename Google Drive files.",
  category: "Automation Utility",
}

];
