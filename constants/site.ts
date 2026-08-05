export const siteConfig = {
  name: "Laraib Khalid",
  title: "Laraib Khalid — Building software with purpose",
  description:
    "Software Engineering student specializing in AI, full-stack development, and developer tools. I build scalable applications with clean architecture and thoughtful user experiences.",
  url: "https://laraib-portfolio-eta.vercel.app",
  ogImage: "/og.png",
  email: "laraibkhalid1010@gmail.com",
  location: "Pakistan",
  role: "Full Stack AI Developer",
  headline: "Software Engineering Student",
  heading: "Building software with purpose, precision, and curiosity.",
  tagline:
    "Software Engineering student specializing in AI, full-stack development, and developer tools. I build scalable applications with clean architecture, thoughtful user experiences, and a passion for solving real-world problems.",
  links: {
    github: "https://github.com/Laraibkhalid111",
    linkedin: "https://www.linkedin.com/in/laraib-khalid149",
    email: "mailto:laraibkhalid1010@gmail.com",
    resume: "/resume.pdf",
  },
  education: {
    degree: "BS Software Engineering",
    school: "COMSATS University Islamabad, Abbottabad Campus",
  },
} as const;

export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#path", label: "Path" },
  { href: "/#contact", label: "Contact" },
] as const;
