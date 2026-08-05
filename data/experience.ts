export type ExperienceItem = {
  id: string;
  org: string;
  role: string;
  type: "leadership" | "community" | "ambassador";
  current?: boolean;
  summary: string;
  highlights: string[];
  link?: string;
};

/** Each role appears once — used only in Journey. */
export const experience: ExperienceItem[] = [
  {
    id: "wtm-lead",
    org: "GDG on Campus — COMSATS University Abbottabad",
    role: "Women Techmakers Lead",
    type: "leadership",
    current: true,
    summary:
      "Leading Women Techmakers on campus — organizing events, mentoring peers, and making tech learning more inclusive.",
    highlights: [
      "Led a session with Hamna Khalil for 40+ participants on careers in technology",
      "Co-organized Build with AI, a Google flagship event, for 80+ participants",
      "Designed membership cards for 50+ community members and certificates across award categories",
      "Collaborate with the core team on technical and networking events",
    ],
    link: "https://gdg.community.dev/gdg-on-campus-comsats-university-abbottabad-pakistan/",
  },
  {
    id: "gdg-core",
    org: "GDG on Campus — COMSATS University Abbottabad",
    role: "Core Team Member",
    type: "community",
    current: true,
    summary:
      "Building peer-to-peer learning spaces that connect academic theory with real developer practice.",
    highlights: [
      "Support technical and networking events across campus",
      "Contribute to community growth and inclusive developer culture",
    ],
  },
  {
    id: "codex-ambassador",
    org: "CodeX 3.0 — NUML",
    role: "Campus Ambassador",
    type: "ambassador",
    summary:
      "Represented CodeX 3.0 at COMSATS Abbottabad and grew student participation through community outreach.",
    highlights: [
      "Encouraged student participation in the technical event",
      "Built campus connections and practiced community outreach",
    ],
  },
];

export const education = {
  degree: "Bachelor of Science — Software Engineering",
  school: "COMSATS University Islamabad, Abbottabad Campus",
  location: "Abbottabad, Pakistan",
  focus: ["Software Engineering", "AI", "Full Stack Development", "System Design", "DSA"],
};

export const certificates = [
  {
    id: "meta-vcs",
    title: "Version Control",
    issuer: "Meta",
    platform: "Coursera",
    issued: "Jul 2026",
    url: "https://coursera.org/account/accomplishments/records/TW3PORQCNP30",
  },
  {
    id: "gdg-web-bootcamp",
    title: "GDG Web Development Bootcamp",
    issuer: "Google Developer Groups — Wah",
    platform: "GDG",
    issued: "2025",
    note: "Completed with Appreciation Certificate",
  },
];

/** Outcomes only — never restate role titles from Journey. */
export const achievements = [
  {
    title: "Build with AI",
    detail: "Co-organized Google flagship campus event for 80+ participants",
  },
  {
    title: "Women in Tech Session",
    detail: "Hosted a session with Hamna Khalil for 40+ participants",
  },
  {
    title: "Community Design Systems",
    detail: "Designed membership cards for 50+ members and multi-category certificates",
  },
  {
    title: "Bootcamp Recognition",
    detail: "Appreciation Certificate — GDG Web Development Bootcamp (Wah)",
  },
];
