export type SkillGroup = {
  id: string;
  label: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    skills: ["Java", "TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    skills: ["React", "Next.js", "Express", "JavaFX", "Swing", "Streamlit", "Vite"],
  },
  {
    id: "ai",
    label: "AI",
    skills: ["Groq", "OpenAI API"],
  },
  {
    id: "databases",
    label: "Databases",
    skills: ["Supabase", "MongoDB", "SQLite"],
  },
  {
    id: "cloud",
    label: "Cloud",
    skills: ["Vercel"],
  },
  {
    id: "devops",
    label: "DevOps",
    skills: ["Git", "GitHub", "Maven"],
  },
  {
    id: "tools",
    label: "Tools",
    skills: ["VS Code", "NetBeans"],
  },
  {
    id: "design",
    label: "Design",
    skills: ["Tailwind CSS", "UI Systems", "Product Thinking"],
  },
];

export const techStackShowcase = [
  "React",
  "TypeScript",
  "Java",
  "Python",
  "Next.js",
  "Express",
  "Supabase",
  "MongoDB",
  "SQLite",
  "Groq",
  "OpenAI",
  "Streamlit",
  "JavaFX",
  "Tailwind CSS",
  "Framer Motion",
  "Vite",
  "Maven",
];
