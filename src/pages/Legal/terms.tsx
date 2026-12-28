import LegalDocumentLayout, { type LegalSection } from "../../components/LegalDocumentLayout";

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    subtitle: "Age requirements & agreement",
    content:
      "You must be at least 13 years old to use this website. By accessing or using any part of this site, you agree to comply with and be bound by these Terms, as well as our Privacy Policy.",
  },
  {
    id: "compliance",
    title: "Compliance with Laws",
    subtitle: "Legal obligations in India",
    content:
      "You agree to comply with all applicable Indian laws, including the Information Technology Act, 2000 and its amendments, and not to use the platform for unlawful purposes.",
  },
  {
    id: "accounts",
    title: "User Accounts & Security",
    subtitle: "Your responsibilities",
    content:
      "Maintain the confidentiality of your account credentials and notify us immediately of unauthorized access, misuse, or security breaches involving your account.",
  },
  {
    id: "property",
    title: "Intellectual Property",
    subtitle: "Copyright & trademarks",
    content:
      "All content, trademarks, software, assets, and branding elements are protected under applicable copyright and intellectual property laws. Openroot Systems is a product brand owned and operated by Openroot Systems; intellectual property belongs to Openroot Systems or the applicable licensors.",
  },
  {
    id: "prohibited",
    title: "Prohibited Activities",
    subtitle: "Restricted usage policies",
    content:
      "Users must not upload malicious content, attempt unauthorized access, reverse engineer systems, scrape platform data, or engage in activities harmful to Openroot Systems or other users.",
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    subtitle: "Legal limitations & disclaimers",
    content:
      "Openroot Systems, operating this service under the Openroot Systems brand, shall not be liable for indirect, incidental, consequential, or business interruption damages arising from platform usage or inability to access services.",
  },
  {
    id: "jurisdiction",
    title: "Jurisdiction & Governing Law",
    subtitle: "Legal jurisdiction",
    content:
      "These Terms shall be governed under the laws of India. Any disputes shall fall under the jurisdiction of courts located in Kolkata, West Bengal.",
    extra: (
      <p>
        <strong>Legal Notice:</strong> Openroot Systems operates Openroot Systems and reserves the right to update these terms at any time. Continued use of the platform constitutes acceptance of revised policies.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <LegalDocumentLayout
      logoSrc="/logo.png"
      brandName="Openroot Systems"
      brandSub="Legal Documentation · Terms Framework"
      title="Terms & Conditions"
      descriptions={[
        "We believe in transparency. Here’s everything you need to know about using Openroot Systems — written clearly for individuals, teams, institutions, and organizations.",
        "Openroot Systems is operated by Openroot Systems. References to “we” and “us” in these terms mean Openroot Systems acting through its Openroot Systems product platform.",
      ]}
      badges={["IT Act 2000", "Kolkata Jurisdiction", "Updated 2026"]}
      sections={sections}
      footerContactLabel="Questions regarding these Terms? Contact:"
      footerContactHref="mailto:connect.openroot@gmail.com"
      footerContactText="connect.openroot@gmail.com"
      copyrightText={`© ${new Date().getFullYear()} Openroot Systems. All rights reserved.`}
    />
  );
}
