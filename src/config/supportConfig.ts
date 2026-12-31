import {
  COMPANY_NAME,
  PRODUCT_WEBSITE_URL,
  UDYAM_REGISTRATION_NUMBER,
} from "./brandConfig";

/**
 * Official Microsoft Store listing URL for Coevas Terminal.
 * Keep null until the Microsoft Store Partner Center listing is published.
 */
export const MICROSOFT_STORE_URL: string | null = null;

export const SUPPORT_CONFIG = {
  companyName: COMPANY_NAME,
  websiteUrl: PRODUCT_WEBSITE_URL,
  udyamNumber: UDYAM_REGISTRATION_NUMBER,
  location: "Kolkata, West Bengal, India",
  supportEmail:
    import.meta.env.VITE_SUPPORT_EMAIL?.trim() || "connect.openroot@gmail.com",
  founderName: "Somnath Banerjee",
  founderRole: "Founder, Openroot Systems",
  founderEmail: "somnathbanerjee@openrootsystems.in",
  whatsappUrl: "https://wa.me/917866049865",
  githubProfileUrl: "https://github.com/COMEONSOM",
  releasesRepoUrl: "https://github.com/COMEONSOM/openroot-web/releases",
  microsoftStoreUrl: MICROSOFT_STORE_URL,
} as const;

export function buildSupportMailto(subject = "Openroot Systems Support Request"): string {
  const body = [
    "Application Name & Version:",
    "Operating System (e.g., Windows 11 / Windows 10):",
    "Description of the Problem:",
    "Steps to Reproduce:",
    "",
    "(Please do not include passwords, API keys, or authentication tokens.)",
  ].join("\n");

  return `mailto:${SUPPORT_CONFIG.supportEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
