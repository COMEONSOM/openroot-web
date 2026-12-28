import LegalDocumentLayout, { type LegalSection } from "../../components/LegalDocumentLayout";
import { BUSINESS_LEGAL_NAME } from "../../config/brandConfig";

const STATUTE_LINKS = {
  s14: "https://ipindia.gov.in/acts/copyright-act-1957/section-14-5",
  s51: "https://ipindia.gov.in/acts/copyright-act-1957/section-51-2",
  s52: "https://ipindia.gov.in/acts/copyright-act-1957/section-52-2",
  s63: "https://ipindia.gov.in/acts/copyright-act-1957/section-63-2",
  s63b: "https://ipindia.gov.in/acts/copyright-act-1957/section-63b",
  s65a: "https://ipindia.gov.in/acts/copyright-act-1957/section-65a",
  s65b: "https://ipindia.gov.in/acts/copyright-act-1957/section-65b",
} as const;

const sections: LegalSection[] = [
  {
    id: "1",
    title: "Introduction and Scope",
    content: [
      "Media Downloader (distributed as Coevas Terminal and powered by the Coevas Panel processing system) is a Windows desktop utility published by Openroot Systems for downloading supported online video, audio, and media files.",
      "This document governs your installation and use of the Media Downloader application and explains how software licensing differs from copyright in downloaded media and third-party platform rules.",
      "Using this application does not automatically grant you copyright ownership or permission over third-party videos, audio, images, or other media hosted on external websites. You remain responsible for verifying that your intended download and use are lawful.",
    ],
  },
  {
    id: "2",
    title: "Software Ownership and Intellectual Property",
    content: [
      `The Media Downloader application (Coevas Terminal), including its source code, interface design, branding, logos, and original assets, is published by ${BUSINESS_LEGAL_NAME} under the Openroot Systems brand and is protected by applicable intellectual property and copyright laws.`,
      "Any third-party libraries, codecs, or bundled utilities remain the property of their respective authors and are subject to their own applicable open-source or distribution licenses.",
      "No ownership title in the application or any Openroot Systems trademark is transferred to you by installing or using the software.",
    ],
  },
  {
    id: "3",
    title: "Software License and Authorized Use",
    content: [
      "Media Downloader (Coevas Terminal) is currently distributed free of charge without a separate paid subscription, activation server, or product key requirement. Subject to this agreement, Openroot Systems grants you a limited, non-exclusive, non-transferable, revocable license to install and run official builds downloaded from authorized Openroot Systems channels or its official GitHub Releases page.",
      "You may use the application for legitimate personal or business workflows where you hold the necessary rights to the target media, and you should keep the application updated through official releases.",
    ],
    list: [
      "Do not sell, sublicense, rent, or redistribute unauthorized copies of the software.",
      "Do not repackage the application or present it as another publisher's product.",
      "Do not remove or alter copyright, attribution, or proprietary notices.",
      "Do not distribute modified or tampered builds in violation of applicable licenses.",
      "Do not use counterfeit, fabricated, or unauthorized license keys or cracked copies, or misrepresent ownership or licensing rights.",
    ],
  },
  {
    id: "4",
    title: "Copyright Ownership of Downloaded Media",
    content: [
      "Videos, music, films, photographs, podcasts, and posts accessible online are typically protected by copyright owned by individual creators, music labels, film studios, publishers, stock media providers, or other rights-holders.",
      "Public accessibility is not the same as copyright authorization. The fact that a video or post can be viewed publicly on the internet does not mean it may be downloaded, copied, redistributed, or commercially reused without the rights-holder's permission or a valid statutory exception.",
    ],
    extra: (
      <p>
        Reference:{" "}
        <a href={STATUTE_LINKS.s14} target="_blank" rel="noopener noreferrer">
          Copyright Act, 1957 — Section 14 (Meaning of Copyright)
        </a>
      </p>
    ),
  },
  {
    id: "5",
    title: "Permitted Downloading Activities",
    content:
      "Depending on applicable law and the relevant platform's terms, legitimate uses of a media downloader generally include:",
    list: [
      "Downloading content that you created or own.",
      "Downloading media for which you have obtained explicit permission from the copyright owner.",
      "Downloading public-domain works after reasonably verifying their public-domain status.",
      "Downloading openly licensed media (such as Creative Commons works) while strictly following the specific license terms — including attribution (BY), non-commercial (NC), no-derivatives (ND), or share-alike (SA) conditions, as not every Creative Commons license permits all forms of reuse.",
      "Using official platform export/download features or relying on statutory exceptions where they genuinely apply to your specific facts.",
    ],
  },
  {
    id: "6",
    title: "Prohibited Downloading and Distribution",
    content:
      "Not every use of a downloader is unlawful, and legality depends on the content, permission, license, and surrounding facts. However, you must not use Media Downloader to knowingly engage in infringing or unauthorized activities, including:",
    list: [
      "Downloading copyright-protected films, music, videos, or other media without authorization where doing so infringes applicable rights.",
      "Redistributing, selling, or uploading unauthorized copies of protected media for commercial gain or on file-sharing/public distribution platforms.",
      "Removing or altering copyright notices or rights-management information without authorization.",
      "Circumventing effective technological protection measures with the intention of infringing copyright, or bypassing access controls in violation of applicable law or platform terms.",
    ],
  },
  {
    id: "7",
    title: "Unauthorized Software Licensing and Software Piracy",
    content: [
      "Software piracy and unauthorized software licensing are legally distinct from copyright infringement involving entertainment media such as videos or music.",
      "Examples of unauthorized software practices include using cracked copies of licensed software, using counterfeit or stolen license keys, bypassing software activation mechanisms, or distributing modified or infringing copies of computer programmes.",
      "Under Indian law, Section 63B of the Copyright Act, 1957 specifically addresses the knowing use of an infringing copy of a computer programme — it applies to software copies rather than ordinary video or music downloads.",
    ],
    extra: (
      <p>
        Reference:{" "}
        <a href={STATUTE_LINKS.s63b} target="_blank" rel="noopener noreferrer">
          Copyright Act, 1957 — Section 63B (Knowing Use of Infringing Copy of Computer Programme)
        </a>
      </p>
    ),
  },
  {
    id: "8",
    title: "Legal Consequences Under Indian Law",
    content:
      "The primary jurisdiction for this documentation is India. Depending on the facts, evidence, and judicial determination, unauthorized use may carry civil remedies, contractual consequences, or criminal liability under the Copyright Act, 1957 (statutory sources reviewed on 2026-12-28):",
    extra: (
      <>
        <h3>Section 51 — When Copyright Is Infringed</h3>
        <p>
          Sets out when doing or authorizing restricted acts without a valid license, or contrary to license conditions, constitutes copyright infringement.{" "}
          <a href={STATUTE_LINKS.s51} target="_blank" rel="noopener noreferrer">
            Official Section 51 text
          </a>
        </p>

        <h3>Section 52 — Certain Acts Not to Be Infringement</h3>
        <p>
          Provides specific statutory exceptions (such as fair dealing for specified purposes). These exceptions are narrowly defined and do not grant an unrestricted right to download or reuse any online media.{" "}
          <a href={STATUTE_LINKS.s52} target="_blank" rel="noopener noreferrer">
            Official Section 52 text
          </a>
        </p>

        <h3>Section 63 — Offence of Copyright Infringement</h3>
        <p>
          Provides criminal penalties for knowingly infringing or abetting the infringement of copyright, specifying imprisonment from six months up to three years and a fine from ₹50,000 up to ₹2,00,000 (with a statutory proviso allowing courts to impose a lower sentence or fine in specified non-commercial cases for adequate and special reasons). Not every license violation automatically results in criminal liability; outcomes depend on the facts and judicial determination.{" "}
          <a href={STATUTE_LINKS.s63} target="_blank" rel="noopener noreferrer">
            Official Section 63 text
          </a>
        </p>

        <h3>Section 63B — Knowing Use of Infringing Copy of a Computer Programme</h3>
        <p>
          Establishes a separate offence specifically for knowingly using an infringing copy of a computer programme, subject to statutory exceptions.{" "}
          <a href={STATUTE_LINKS.s63b} target="_blank" rel="noopener noreferrer">
            Official Section 63B text
          </a>
        </p>

        <h3>Section 65A — Protection of Technological Measures</h3>
        <p>
          Addresses circumventing an effective technological measure applied to protect copyright with the intention of infringing copyright, subject to specified statutory exceptions (including lawful encryption research, security testing, and non-infringing uses).{" "}
          <a href={STATUTE_LINKS.s65a} target="_blank" rel="noopener noreferrer">
            Official Section 65A text
          </a>
        </p>

        <h3>Section 65B — Protection of Rights Management Information</h3>
        <p>
          Covers knowingly removing or altering rights-management information without authority, or distributing/communicating copies knowing such information has been removed or altered without authority.{" "}
          <a href={STATUTE_LINKS.s65b} target="_blank" rel="noopener noreferrer">
            Official Section 65B text
          </a>
        </p>
      </>
    ),
  },
  {
    id: "9",
    title: "User Responsibilities",
    content: "As a user of Media Downloader, you are responsible for:",
    list: [
      "Confirming that you hold the necessary ownership, license, or explicit permission before downloading or reusing media.",
      "Respecting creator attribution and complying with all license restrictions (including non-commercial or share-alike conditions).",
      "Following the terms of service of the websites and platforms you access.",
      "Avoiding unauthorized redistribution, commercial exploitation beyond granted rights, or bypassing protected access controls for infringing purposes.",
      "Retaining records of permissions or licenses where appropriate.",
    ],
  },
  {
    id: "10",
    title: "Third-Party Platform and Service Restrictions",
    content: [
      "External websites and media platforms (such as YouTube, Instagram, Facebook, and Threads) operate under their own Terms of Service, which are separate from statutory copyright law.",
      "Some platforms restrict automated downloading outside their official features. Even where copyright law permits a particular action, platform rules may still apply, and Media Downloader's functionality does not override third-party platform restrictions.",
      "Openroot Systems is not affiliated with, sponsored by, or endorsed by any third-party media platform.",
    ],
  },
  {
    id: "11",
    title: "Security and Unauthorized Modification",
    content: "To protect users and software integrity, you must not:",
    list: [
      "Distribute tampered or compromised installers as official Openroot Systems releases.",
      "Inject malicious code into the application or its distribution packages.",
      "Modify the software to misrepresent its origin or publisher.",
      "Attempt unauthorized access to Openroot Systems infrastructure or protected services.",
    ],
  },
  {
    id: "12",
    title: "Limitation of Licence and Disclaimer",
    content: [
      "Media Downloader is provided as a general-purpose utility tool on an \"AS IS\" and \"AS AVAILABLE\" basis. Openroot Systems does not represent that every item accessible on external platforms is free to download, copy, or reuse.",
      "This software license governs only your right to run the Media Downloader software and does not grant any rights over third-party content. Legal responsibility for how the software and downloaded files are used is determined under applicable law and the relevant facts.",
    ],
  },
  {
    id: "13",
    title: "Violations and Reporting",
    content: [
      "Media Downloader is a client-side desktop application and does not include an automated copyright-enforcement or takedown portal.",
      "Where credible rights-holder concerns or unauthorized software distributions are brought to Openroot Systems' attention, Openroot Systems may review the report, suspend or remove unauthorized Openroot-hosted distribution links where technically and legally appropriate, or refer serious matters to appropriate legal channels subject to applicable law and due process.",
    ],
  },
  {
    id: "14",
    title: "Updates and Amendments",
    content:
      "Openroot Systems may update this document from time to time to reflect changes in applicable law, statutory guidance, or software functionality. Updated versions take effect when published on the official website.",
  },
  {
    id: "15",
    title: "Legal Notice",
    content: [
      "This document provides general information about software licensing, copyright compliance and responsible use. It is not legal advice and does not replace advice from a qualified legal professional.",
      "Copyright and intermediary laws differ outside India. If you access or use this software from another jurisdiction, you are responsible for complying with the laws applicable in your jurisdiction. This document is maintained as a draft subject to review by a qualified Indian intellectual-property lawyer.",
    ],
    extra: (
      <p>
        Official website:{" "}
        <a href="https://openrootsystems.in" target="_blank" rel="noopener noreferrer">
          openrootsystems.in
        </a>
      </p>
    ),
  },
];

export default function License() {
  return (
    <LegalDocumentLayout
      logoSrc="/logo.png"
      brandName="Openroot Systems"
      brandSub="Media Downloader (Coevas Terminal) · Software License & Copyright Compliance"
      title="Software License & Copyright Compliance"
      descriptions={[
        "This document governs the Media Downloader (Coevas Terminal) desktop application by Openroot Systems and explains software licensing, copyright ownership of downloaded media, and third-party platform rules under Indian law.",
      ]}
      badges={[
        "Indian Copyright Act, 1957",
        "Software License & Media Compliance",
        "Draft for Legal Review",
      ]}
      summary={
        <>
          <p className="legal-doc__summary-title">At a Glance — Three Separate Rules</p>
          <p style={{ margin: 0 }}>
            <strong>1. Software License:</strong> Free permission to run official Coevas Terminal builds.{" "}
            <strong>2. Media Copyright:</strong> Downloading requires permission, a valid license, or a statutory exception.{" "}
            <strong>3. Platform Terms:</strong> External websites maintain their own terms that this tool does not override.
          </p>
        </>
      }
      sections={sections}
      footerNote="Statutory references reviewed against ipindia.gov.in on 2026-12-28. Draft pending formal IP counsel review."
      footerContactLabel="Official website:"
      footerContactHref="https://openrootsystems.in"
      footerContactText="openrootsystems.in"
      copyrightText="© 2026 Openroot Systems. All rights reserved."
    />
  );
}
