export type SkillCategory = {
  title: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend Development",

    description:
      "Building scalable APIs, application logic, and software architecture.",

    skills: [
      "Python",
      "Flask",
      "REST APIs",
      "SQLAlchemy",
      "SQL",
      "Java",
      "C++",
      "JavaScript",
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "SDLC",
      "pytest",
    ],
  },

  {
    title: "Artificial Intelligence",

    description:
      "Developing AI-powered applications using local and cloud technologies.",

    skills: [
      "Machine Learning",
      "Deep Learning",
      "AI Applications",
      "Vector Search",
      "FAISS",
      "Ollama",
      "LiteLLM",
      "Faster-Whisper",
      "Streamlit",
    ],
  },

  {
    title: "Frontend Development",

    description:
      "Creating responsive user interfaces using modern web technologies.",

    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },

  {
    title: "Databases",

    description:
      "Designing and managing relational databases.",

    skills: [
      "SQL",
      "Database Design",
      "SQLite",
    ],
  },

  {
    title: "Developer Tools",

    description:
      "Tools and platforms used for development, version control, testing, and application development.",

    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Linux",
    ],
  },

  {
    title: "Systems Engineering & Cybersecurity",

    description:
      "Systems engineering and security practices applied through projects and hands-on work.",

    skills: [
      "Systems Engineering",
      "Cybersecurity",
      "OWASP Juice Shop",
      "Network Fundamentals",
      "Security Testing",
      "Docker",
      "Linux",
      "Windows",
      "Hardware Diagnostics",
      "JWT",
      "Authentication & Authorization",
    ],
  },
  {
    title: "Native App Development",
    description: "Building native applications with Apple's Swift frameworks.",
    skills: ["Swift", "SwiftUI", "SwiftData"],
  },
];
