export const profile = {
  name: "Malsha Prabhasara",
  handle: "Malsha247",
  role: "Software Developer & QA Engineer",
  location: "Colombo / Monaragala, Sri Lanka",
  availability: "Open to opportunities",
  email: "malsha.prabhasara2001@gmail.com",
  phone: "+94 77 032 6787",
  phoneHref: "tel:+94770326787",
  resumeUrl: "/Malsha%20Resume.pdf",
  avatar: "/profile (2).png",
  github: "https://github.com/Malsha247",
  linkedin: "https://www.linkedin.com/in/malsha-prabhasara-0468a83ab",
};

export type ProjectCategory = "All" | "Full-Stack" | "Mobile & Desktop";

export type ProjectItem = {
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
};

export const projects: ProjectItem[] = [
  {
    title: "Personal Expense Tracker",
    subtitle: "Full-Stack Personal Project",
    category: "Full-Stack",
    description:
      "A personal expense tracking web application developed using Next.js, Prisma, and PostgreSQL for managing daily income and spending.",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "TypeScript"],
    github: "https://github.com/Malsha247/personal-expense-tracker",
    demo: "https://personal-expense-tracker-psi-ten.vercel.app",
  },
  {
    title: "Wasantha Eco Husk Solutions",
    subtitle: "Final Year Project",
    category: "Full-Stack",
    description:
      "An online coconut husk product management and ordering platform built for streamlining inventory and customer orders.",
    technologies: ["React", "PHP", "MySQL"],
    github: "https://github.com/Malsha247/Final_Project-",
    demo: "https://wasantha-eco-husk-solutions.vercel.app/",
  },
  {
    title: "Student Management System",
    subtitle: "Final Year Project · ESoft Metro Campus",
    category: "Mobile & Desktop",
    description:
      "A desktop management system for organizing student profiles, enrollments, and academic records.",
    technologies: ["C#", "Visual Studio", "SQL Server"],
  },
  {
    title: "Word Guessing Mobile Application",
    subtitle: "Second Year Mini Project · UOM BIT",
    category: "Mobile & Desktop",
    description:
      "An Android word-guessing game application built with Kotlin and Android Studio.",
    technologies: ["Kotlin", "Android Studio"],
  },
  {
    title: "Web-Based Online Shopping System",
    subtitle: "Second Year Group Project · UOM BIT",
    category: "Full-Stack",
    description:
      "A web-based e-commerce system for managing product catalogs, customer accounts, and online orders.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  },
];

export type ExperienceItem = {
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  current?: boolean;
};

export const experiences: ExperienceItem[] = [
  {
    role: "Full Stack Developer Intern",
    organization: "Ministry of Transport, Highways and Urban Development",
    location: "Pelawatta",
    period: "2026",
    description:
      "Developing and maintaining full-stack web applications and internal digital systems.",
    current: true,
  },
  {
    role: "Draughtsman Intern",
    organization: "Irrigation Department",
    location: "Monaragala",
    period: "Jan 2021 - Jan 2022",
    description:
      "Completed a one-year internship as a Draughtsman, supporting technical drafting and engineering documentation.",
  },
];

export type EducationItem = {
  qualification: string;
  institute: string;
  period: string;
  description: string;
};

export const education: EducationItem[] = [
  {
    qualification: "Bachelor of Information Technology (BIT)",
    institute: "University of Moratuwa",
    period: "Final Year",
    description:
      "Focusing on software development, web technologies, databases, and software quality engineering.",
  },
  {
    qualification: "Diploma in Human Resource Management",
    institute: "IMBS Campus",
    period: "Present - 2026",
    description:
      "Studying personnel management, labor relations, and organizational behavior.",
  },
  {
    qualification: "Diploma in IT & English",
    institute: "ESoft Metro Campus",
    period: "2020 - 2021",
    description:
      "Gained foundational knowledge in information technology and professional communication.",
  },
  {
    qualification: "G.C.E. Advanced Level · Technology Stream",
    institute: "Mahanama Central College, Monaragala",
    period: "2020",
    description:
      "Results: Engineering Technology (C), Information Technology (S), Science for Technology (S).",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    title: "Backend & Databases",
    items: ["PHP", "MySQL", "PostgreSQL", "Prisma"],
  },
  {
    title: "Languages",
    items: ["Java", "Python", "C#", "Kotlin"],
  },
  {
    title: "QA & Tooling",
    items: ["Playwright", "Postman", "Git", "GitHub"],
  },
  {
    title: "Productivity",
    items: ["Word", "Excel", "PowerPoint", "Outlook"],
  },
];
