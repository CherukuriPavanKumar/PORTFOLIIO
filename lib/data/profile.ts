export const SITE_URL = "https://jdhruv.dev";

export const USER = {
  displayName: "Pavan Kumar Cherukuri",
  username: "CherukuriPavanKumar",
  taglines: ["20 • Engineer", "Always Learning", "Trying to do better", "As restless as ever"],
  email: "pavankumarcherukuri01@gmail.com",
  github: "https://github.com/CherukuriPavanKumar",
  twitter: "https://x.com/PavanKu13960668",
  linkedin: "https://www.linkedin.com/in/cherukuripavankumar369/",
  medium: "",
  resume: "/resume.pdf",
  initialVisitorCount: 27044,
};

export const ABOUT_PARAGRAPHS = [
  "I'm a builder who's still figuring things out, but doing it by creating along the way. I enjoy working at the intersection of AI and real-world impact, whether it's building systems, experimenting with LLMs, or turning ideas into something real.",
  "At my core, I'm curious not just about technology, but about how it shapes the way people think, act, and grow. That curiosity pushes me beyond just coding into exploring meaning and purpose.",
  "I don't see growth as just skills or achievements, but as becoming more aware, disciplined, and aligned with what I'm doing, and that's something I'm continuously working on.",
];

export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl: string;
  role: string;
  employmentType: string;
  periodStart: string;
  periodEnd: string;
  description: string;
  skills: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exxat-backend-2026",
    company: "Exxat",
    companyUrl: "https://exxat.com/?utm_source=jdhruv.dev",
    role: "Backend Developer Intern",
    employmentType: "Internship",
    periodStart: "01.2026",
    periodEnd: "04.2026",
    description:
      "Engineered an API key management system for ExxatPrism and implemented a YARP-based gateway to securely expose internal APIs. Additionally, developed an automation script to enable efficient end-to-end testing of the platform.",
    skills: ["C#", "ASP.NET Core", "YARP", "SQL Server", "JavaScript", "Playwright"],
  },
  {
    id: "exxat-summer-2025",
    company: "Exxat",
    companyUrl: "https://exxat.com/?utm_source=jdhruv.dev",
    role: "Developer Intern",
    employmentType: "Summer Internship",
    periodStart: "04.2025",
    periodEnd: "5.2025",
    description:
      "Developed two remote MCP servers: a Helpdesk ticketing server enabling creation of support tickets and a CRUD server for Exxat’s testing APIs, both accessible via MCP clients like OpenAI Playground and Claude Desktop.",
    skills: ["Python", "FastMCP", "Docker", "ngrok", "OpenAI"],
  },
];

export interface EducationItem {
  id: string;
  institution: string;
  institutionUrl?: string;
  degree: string;
  field: string;
  periodStart: string;
  periodEnd: string;
  description: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: "gcet-btech",
    institution: "G H Patel Institute of Technology",
    institutionUrl: "https://gcet.ac.in/",
    degree: "Bachelor of Technology",
    field: "Computer Engineering",
    periodStart: "2022",
    periodEnd: "2026",
    description:
      "I am currently pursuing my Bachelor of Technology in Computer Engineering at G H Patel Institute of Technology. I am in my final year of study and will graduate in 2026.",
  },
  {
    id: "parth-hs",
    institution: "Parth School of Science and Technology",
    degree: "State Board",
    field: "High School",
    periodStart: "2018",
    periodEnd: "2022",
    description:
      "I completed my High School education at Parth School of Science and Technology. I was a student of the High School and I graduated in 2022.",
  },
  {
    id: "baroda-js",
    institution: "Baroda High School",
    degree: "State Board",
    field: "Junior School",
    periodStart: "2007",
    periodEnd: "2018",
    description:
      "I completed my Junior School education at Baroda High School. I was a student of the Junior School and I graduated in 2018.",
  },
];

export const QUOTE = {
  text: "Any intelligent fool can make things bigger and more complex... It takes a touch of genius — and a lot of courage to move in the opposite direction.",
  author: "E. F. Schumacher",
};

export const FALLBACK_SPOTIFY = {
  album: "The Odyssey (Original Motion Picture Soundtrack)",
  albumImageUrl: "/images/spotify-circe.jpg",
  artist: "Ludwig Göransson, Samantha Morton",
  isPlaying: false,
  playedAt: "2026-09-01T07:16:03.586Z",
  songUrl: "https://open.spotify.com/track/6KRxcGLNGrv7Qa6ef12XPP",
  title: "Circe",
};

export const FALLBACK_WAKATIME = {
  isOnline: false,
  todayText: null as string | null,
  todaySeconds: 0,
  yesterdayText: null as string | null,
  yesterdaySeconds: 0,
  topLanguage: null as string | null,
  editor: null as string | null,
};
