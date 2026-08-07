export const profile = {
  name: "Durjoy Mrong",
  role: "Full Stack Software Engineer",
  tagline:
    "Ships enterprise backend systems by day, platformer levels by night. Currently building the business logic layer of a microfinance platform.",
  location: "Dhaka, Bangladesh",
  email: "durjoym20@gmail.com",
  phone: "+880 172 1200 370",
  links: {
    github: "https://github.com/DurjoyJacob",
    linkedin: "https://linkedin.com/in/durjoy-mrong",
  },
};

export const stats = [
  { label: "Years shipping code", value: "1.5+" },
  { label: "Architecture layers touched", value: "4" },
  { label: "Languages spoken", value: "2" },
];

export type PatchNote = {
  version: string;
  title: string;
  company: string;
  dates: string;
  changes: string[];
};

export const experience: PatchNote[] = [
  {
    version: "v1.1",
    title: "Junior Software Engineer",
    company: "FlyInfoSoft Technologies Limited",
    dates: "Jan 2025 — Present",
    changes: [
      "Working full stack on an enterprise microfinance platform: business logic and data-access layers in C#/.NET (n-tier: Model → Repository → BLL → Controller), UI in React/TypeScript/MUI.",
      "Designing and documenting RESTful APIs with Swagger/OpenAPI.",
      "Generating operational reports using Crystal Reports.",
      "Collaborating with architects and frontend engineers; contributing to code reviews and sprint planning.",
    ],
  },
  {
    version: "v1.0",
    title: "Software Engineer Intern",
    company: "FlyInfoSoft Technologies Limited",
    dates: "Aug 2024 — Dec 2024",
    changes: [
      "Collaborated with artists and designers to integrate game assets and animations.",
      "Debugged and optimized application performance for a smoother end-user experience.",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  period: string;
  summary: string;
  stack: string[];
  kind: "web" | "game";
};

export const projects: Project[] = [
  {
    id: "microfinance",
    title: "Microfinance Platform",
    period: "Jan 2025 — Present",
    summary:
      "Full stack contribution to an enterprise microfinance system — n-tier C#/.NET backend, React/TypeScript/MUI frontend, Swagger-documented APIs, Crystal Reports for operational reporting.",
    stack: ["C#", ".NET", "React", "TypeScript", "MUI", "Swagger", "Crystal Reports"],
    kind: "web",
  },
  {
    id: "platformer",
    title: "2D Platformer Game",
    period: "Aug 2024 — Feb 2025",
    summary:
      "Designed levels with traps, puzzles, and collectibles. Built AI behaviors for enemies and NPCs, and handled character movement, physics, and sprite animation in Unity.",
    stack: ["Unity", "C#", "Game AI", "Physics"],
    kind: "game",
  },
  {
    id: "weather",
    title: "Weather Forecast Web App",
    period: "Jun 2023",
    summary:
      "Full stack weather app pulling live data from the OpenWeather API, with dynamic visuals that shift with conditions and a location search feature.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "OpenWeather API"],
    kind: "web",
  },
];

export type SkillGroup = {
  category: string;
  skills: { name: string; level: number }[]; // level 0-100
};

export const skillTree: SkillGroup[] = [
  {
    category: "Backend",
    skills: [
      { name: "C# / .NET", level: 78 },
      { name: "RESTful APIs", level: 75 },
      { name: "Swagger / OpenAPI", level: 65 },
      { name: "OOP & SOLID", level: 80 },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React.js / Next.js", level: 82 },
      { name: "TypeScript", level: 78 },
      { name: "Redux", level: 70 },
      { name: "Material-UI / Tailwind", level: 75 },
    ],
  },
  {
    category: "Tools & Practice",
    skills: [
      { name: "Git / GitHub", level: 80 },
      { name: "Crystal Reports", level: 60 },
      { name: "Unity", level: 72 },
      { name: "Agile / Code Review", level: 70 },
    ],
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Science and Engineering",
  school: "Independent University, Bangladesh",
  dates: "2020 — 2024",
  note: "Minor in Big Data and High Performance Computing",
};
