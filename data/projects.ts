export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  featured: boolean;
  status: "featured" | "supporting";
  year: string;
  timeline: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string[];
  challenges: string[];
  lessons: string[];
  features: string[];
  tech: string[];
  categories: string[];
  github: string;
  live?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "flashmind-ai",
    title: "FlashMind AI",
    subtitle: "AI-powered flashcard learning platform",
    featured: true,
    status: "featured",
    year: "2026",
    timeline: "2026",
    description:
      "An educational web app that turns static flashcards into an interactive study experience with AI tutoring and voice explanations.",
    problem:
      "Traditional flashcards store facts but rarely explain them. Students need context, guidance, and a study flow that adapts to how they learn.",
    solution:
      "FlashMind combines flashcard CRUD, study mode, Groq-powered tutoring, browser text-to-speech, and Supabase persistence so learners can create, review, and understand content in one place.",
    architecture: [
      "React + TypeScript frontend (Vite)",
      "Supabase for flashcard persistence",
      "Groq API for context-aware tutoring",
      "Web Speech API for voice explanations",
      "Dashboard and Study Mode as primary surfaces",
    ],
    challenges: [
      "Designing an AI tutor that stays educational and grounded in card context",
      "Building a keyboard-friendly study loop with progress tracking",
      "Keeping search, filtering, and persistence fast enough for real study sessions",
    ],
    lessons: [
      "AI features feel premium when they support a clear user workflow",
      "Typed frontend architecture pays off as product surfaces grow",
      "Voice and search are small UX details that change study quality",
    ],
    features: [
      "Create, edit, delete flashcards",
      "Interactive study mode with card flip",
      "AI tutor Q&A",
      "Voice explanation controls",
      "Realtime search and category filters",
      "Supabase-backed persistence",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Groq", "Web Speech API"],
    categories: ["AI", "Web", "Education"],
    github: "https://github.com/Laraibkhalid111/FlashMind-AI",
    accent: "#64ffda",
  },
  {
    slug: "gitforge",
    title: "GitForge",
    subtitle: "Desktop Git simulator with commit graph visualization",
    featured: true,
    status: "featured",
    year: "2026",
    timeline: "2026",
    description:
      "A JavaFX desktop application that simulates core Git operations while demonstrating data structures through an interactive visual interface.",
    problem:
      "Git workflows are abstract for many learners. Without seeing commits, branches, and merges as structures, version control stays mysterious.",
    solution:
      "GitForge models repositories, commits, branches, and merges with custom data structures, persists them in SQLite, and renders an interactive DAG so students can explore Git concepts visually.",
    architecture: [
      "JavaFX UI with FXML and CSS",
      "Controller → Service → DAO layering",
      "SQLite persistence",
      "DAG-based commit graph with zoom and pan",
      "Analytics dashboard over repository activity",
    ],
    challenges: [
      "Representing Git history as a directed acyclic graph",
      "Simulating merges and branch switching without real Git internals",
      "Keeping visualization interactive while data stays consistent in SQLite",
    ],
    lessons: [
      "DSA becomes memorable when tied to a product people already use",
      "Layered desktop architecture keeps UI and domain logic maintainable",
      "Visual analytics help users trust simulated systems",
    ],
    features: [
      "Repository create/edit/delete/search",
      "Commit history with parent-child relationships",
      "Branch management and hierarchy",
      "Merge simulation and conflict simulation",
      "Interactive commit graph",
      "Analytics charts and activity tracking",
    ],
    tech: ["Java", "JavaFX", "SQLite", "Maven", "MaterialFX", "JUnit 5"],
    categories: ["Desktop", "DSA", "Systems"],
    github: "https://github.com/Laraibkhalid111/GitForge",
    accent: "#7c9cff",
  },
  {
    slug: "sakoon-ai",
    title: "Sakoon AI",
    subtitle: "AI-powered mental wellness assistant",
    featured: true,
    status: "featured",
    year: "2026",
    timeline: "2026",
    description:
      "A Streamlit application that provides empathetic conversations, mood analysis, and downloadable wellness reports — designed to support reflection, not replace therapy.",
    problem:
      "People need accessible emotional support tooling, but naive chatbots can feel unsafe or unhelpful without structure, mood awareness, and clear boundaries.",
    solution:
      "Sakoon AI combines LLM conversations, mood analysis, session memory, PDF reports, and email summaries inside a focused Streamlit interface with secure API key handling.",
    architecture: [
      "Streamlit interface as the product shell",
      "Conversation manager with prompt builder and memory",
      "OpenAI API for empathetic responses",
      "Mood analysis for session signals",
      "PDF generation and SMTP email reporting",
    ],
    challenges: [
      "Balancing empathy with clear non-clinical boundaries",
      "Turning conversation sessions into useful wellness reports",
      "Keeping configuration and secrets out of the application surface",
    ],
    lessons: [
      "AI products in sensitive domains need safety framing first",
      "Reports and summaries make ephemeral chats feel actionable",
      "Modular Python services keep chatbot logic testable and clear",
    ],
    features: [
      "Empathetic AI chatbot",
      "Mood analysis",
      "Session report generation",
      "Email summaries",
      "Downloadable wellness reports",
      "Secure API key management",
    ],
    tech: ["Python", "Streamlit", "OpenAI API", "SMTP", "PDF generation"],
    categories: ["AI", "Health", "Python"],
    github: "https://github.com/Laraibkhalid111/Sakoon-Ai",
    accent: "#a78bfa",
  },
  {
    slug: "amazon-clone",
    title: "Amazon Clone",
    subtitle: "Full-stack commerce app with secure REST API",
    featured: true,
    status: "featured",
    year: "2026",
    timeline: "2026",
    description:
      "An Amazon-style eCommerce application evolved from a static HTML/CSS design into a React + Express + MongoDB product with auth, admin surfaces, and tests.",
    problem:
      "A static storefront teaches layout, but production thinking requires auth, APIs, persistence, security middleware, and a path from design to deployable app.",
    solution:
      "The project was converted phase-by-phase into a MERN stack: Vite React client, Express 5 API, MongoDB, JWT auth, Helmet/rate limiting, and seed scripts.",
    architecture: [
      "Vite React storefront and admin UI",
      "Express REST API with uploads",
      "MongoDB via Mongoose",
      "JWT authentication with bcrypt",
      "Security stack: Helmet, rate limits, validation",
    ],
    challenges: [
      "Migrating a static design into a maintainable client/server split",
      "Hardening auth and API surfaces without overcomplicating DX",
      "Seeding demo data safely without committing secrets",
    ],
    lessons: [
      "Security defaults belong in the first API scaffold",
      "Seed + test workflows make fullstack demos recruiter-ready",
      "Phased migration keeps UI fidelity while the backend matures",
    ],
    features: [
      "Storefront and admin UI",
      "JWT auth with bcrypt",
      "Product/media uploads",
      "MongoDB persistence",
      "Rate limiting and Helmet",
      "API seed and demo accounts",
    ],
    tech: ["React", "Express", "MongoDB", "JWT", "Vite", "Axios"],
    categories: ["Full Stack", "Web", "Commerce"],
    github: "https://github.com/Laraibkhalid111/amazon",
    accent: "#38bdf8",
  },
  {
    slug: "hospital-management-system",
    title: "Hospital Management System",
    subtitle: "Java Swing desktop app for hospital operations",
    featured: false,
    status: "supporting",
    year: "2026",
    timeline: "2026",
    description:
      "A desktop Hospital Management System built with Java and Swing, demonstrating OOP design across patients, doctors, appointments, billing, and reports.",
    problem:
      "Hospital workflows need modular domain models and role-aware dashboards — a strong proving ground for OOP and GUI architecture.",
    solution:
      "The app provides authentication, patient and doctor management, appointment scheduling, billing, and reporting through a modular Swing interface.",
    architecture: [
      "Java domain classes for core entities",
      "Swing GUI modules per workflow",
      "Shared base frame patterns",
      "Role-based dashboard entry",
    ],
    challenges: [
      "Keeping related hospital workflows modular without a heavy framework",
      "Modeling OOP relationships across patients, doctors, and appointments",
      "Designing usable desktop forms for operational tasks",
    ],
    lessons: [
      "Clear domain modeling is the foundation of maintainable desktop software",
      "GUI projects teach event-driven design early",
      "Role-based entry points improve operational clarity",
    ],
    features: [
      "Secure login and role-based dashboard",
      "Doctor and patient management",
      "Appointment scheduling",
      "Billing records",
      "Hospital and patient reports",
    ],
    tech: ["Java", "Swing", "OOP", "NetBeans"],
    categories: ["Desktop", "Java", "OOP"],
    github: "https://github.com/Laraibkhalid111/HospitalManagementSystem",
    accent: "#94a3b8",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}
