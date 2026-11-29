export const SITE = {
  name: "Yusuf Opoola",
  title: "Yusuf Opoola — Software Engineer",
  description:
    "Yusuf Opoola is a full-stack software engineer in Lagos, Nigeria, building web products with React and Next.js on the front end and Node.js, Python and C#/.NET on the back end.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ysk.vercel.app",
  intro: "I build fast, accessible web products end to end: TypeScript from browser to server, plus Python and C# on the back end.",
  openToWork: true,
  location: "Lagos, Nigeria",
  pitch:
    "Full-stack engineer, Lagos-based, seeks hard problems and good people to solve them with. Fluent in TypeScript, Python and C#, from the interface down to the database.",
};

export const SOCIALS = {
  github: "https://github.com/Yuskhosmith",
  resume:
    "https://docs.google.com/document/d/1H2EzsVcUzNEt71f-AK2BwAulovOM5Fh_XYabMyvR-Ro/edit?usp=sharing",
  x: "https://x.com/yuskhosmith",
  linkedin: "https://www.linkedin.com/in/yusufopoola/",
  instagram: "https://www.instagram.com/yuskhosmith/",
  email: "mailto:yuskhosmith1@gmail.com",
  emailAddress: "yuskhosmith1@gmail.com",
};

export type Employment = "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship";

export type Experience = {
  title: string;
  company: string;
  start: string;
  end: string | null;
  employment?: Employment;
};

export const EXPERIENCE: Experience[] = [
  { title: "Software Engineer II", company: "KPMG Nigeria", start: "2026-10", end: null },
  { title: "Software Engineer", company: "KPMG Nigeria", start: "2025-09", end: "2026-09" },
  { title: "Software Engineer", company: "SparkXplorer", start: "2025-01", end: "2025-09", employment: "Part-time" },
  { title: "Software Engineer", company: "Idealabs Software Limited", start: "2025-06", end: "2025-08" },
  { title: "Software Engineer", company: "Talnts App", start: "2024-10", end: "2025-05" },
  { title: "Software Engineer", company: "Eulav", start: "2024-02", end: "2024-10" },
  { title: "Full Stack Web and Python Instructor", company: "New Horizons", start: "2024-01", end: "2024-10" },
  { title: "Full Stack Engineer", company: "Talnts App", start: "2023-08", end: "2024-04" },
  { title: "Engineering Intern", company: "Chronicles SDC", start: "2022-01", end: "2022-08" },
];

export type Education = {
  school: string;
  course: string;
  start: string;
  end: string | null;
};

export const EDUCATION: Education[] = [
  { school: "MIVA Open University", course: "Masters in Information Technology - AI", start: "2026-09", end: "2027-08" },
  { school: "Lagos State University", course: "BSc. Computer Science", start: "2018-09", end: "2023-05" },
];

export type Project = {
  slug: string;
  tag?: string;
  name: string;
  tagline: string;
  img: string;
  labels: string[];
  link?: string;
  github?: string;
};

export const PROJECTS: Project[] = [
  {
    tag: "Gig",
    slug: "abele",
    name: "Abele",
    labels: ["Node.js", "TypeScript", "Vue"],
    tagline: "A Property Valuation and Management System for real estate companies to manage their properties and tenants.",
    img: "/images/abele.png",
    link: "https://abele-frontend-v1.vercel.app/",
  },
  {
    tag: "Final Year Project",
    slug: "codegridx",
    name: "CodeGridX",
    labels: ["Python", "Django", "JavaScript"],
    tagline: "A learning management system for programming education.",
    img: "/images/codegridx.png",
    link: "http://yuskhosmith.pythonanywhere.com/",
  },
  {
    tag: "Archive",
    slug: "portfolio-v2",
    name: "Portfolio v2",
    labels: ["Next.js", "GSAP"],
    tagline:
      "The previous edition of this site: a monochrome Next.js build with GSAP motion, chained experience and a light/dark theme.",
    img: "/images/portfolio-v2.png",
    link: "/v2",
  },
  {
    tag: "Gig",
    slug: "urge-talks",
    name: "Urge Talks",
    labels: ["Live", "Python", "Django", "JavaScript", "Next.js"],
    tagline:
      "A subscription based video sharing app that allows speakers share their content to a new audience.",
    img: "/images/urgetalks.png",
    link: "https://urgetalks.com/",
  },
  {
    slug: "email-client",
    name: "Email Client",
    labels: ["CS50", "Python", "Django", "JavaScript"],
    tagline:
      "A simple email client app, users can send and receive emails, and also send broadcast/copy of mails.",
    img: "/images/emailclient.png",
    github: "https://github.com/Yuskhosmith/CS50-Web-Programming/tree/master/Project%203",
  },
  {
    slug: "network",
    name: "Network",
    labels: ["CS50", "Python", "Django", "JavaScript"],
    tagline:
      "A social network where users can follow each other, post, like others' posts, and also edit previous posts.",
    img: "/images/network.png",
    github: "https://github.com/Yuskhosmith/CS50-Web-Programming/tree/master/project4",
  },
  {
    slug: "commerce",
    name: "Commerce",
    labels: ["CS50","Python", "Django", "JavaScript"],
    tagline:
      "An auction website where people can bid for listed items, and also comment on listed items.",
    img: "/images/auctions.png",
    github: "https://github.com/Yuskhosmith/CS50-Web-Programming/tree/master/Project%202",
  },
  {
    slug: "quiz-app",
    name: "Quiz App",
    labels: ["Python", "JavaScript"],
    tagline:
      "A pop quiz app that allows teachers set quiz, and students attempt it by using the quiz id.",
    img: "/images/quizapp.png",
    github: "https://github.com/Yuskhosmith/QuizApp",
  },
];

export type Tech = { name: string; src?: string; icon?: "github"; invertOnDark?: boolean; daily?: boolean; kind: string };

const tech = (file: string) => `/tech/${file}.svg`;

export const TECHNOLOGIES: { name: string; items: Tech[] }[] = [
  {
    name: "Development",
    items: [
      { name: "Python", kind: "language", src: tech("python-original"), daily: true },
      { name: "TypeScript", kind: "language", src: tech("typescript-original"), daily: true },
      { name: "C#", kind: "language", daily: true },
      { name: ".NET", kind: "framework", daily: true },
      { name: "EF Core", kind: "orm", daily: true },
      { name: "Next.js", kind: "framework", src: tech("nextjs-original"), invertOnDark: true, daily: true },
      { name: "React.js", kind: "library", src: tech("react-original"), daily: true },
      { name: "Django", kind: "framework", src: tech("django-plain"), invertOnDark: true },
      { name: "Flask", kind: "framework" },
      { name: "FastAPI", kind: "framework" },
      { name: "Vue", kind: "framework" },
      { name: "Node.js", kind: "runtime" },
      { name: "SQL", kind: "language" },
      { name: "MongoDB", kind: "data" },
      { name: "HTML5", kind: "web", src: tech("html5-original") },
      { name: "CSS3", kind: "web", src: tech("css3-original") },
      { name: "Tailwind CSS", kind: "web", src: tech("tailwindcss-original") },
      { name: "Sass", kind: "web", src: tech("sass-original") },
      { name: "JavaScript", kind: "language", src: tech("javascript-original") },
      { name: "C", kind: "language", src: tech("c-original") },
      { name: "Postgres", kind: "data", src: tech("postgresql-original") },
      { name: "Git", kind: "tools", src: tech("git-original") },
    ],
  },
  {
    name: "Apps",
    items: [
      { name: "VS Code", kind: "apps", src: tech("vscode-original") },
      { name: "Figma", kind: "apps", src: tech("figma-original") },
    ],
  },
  {
    name: "Services",
    items: [
      { name: "GitHub", kind: "services", icon: "github" },
      { name: "AWS", kind: "cloud", src: tech("aws"), invertOnDark: true },
      { name: "Azure", kind: "cloud" },
      { name: "Heroku", kind: "cloud", src: tech("heroku-original") },
    ],
  },
  {
    name: "OS",
    items: [
      { name: "macOS", kind: "os", src: tech("apple-original"), invertOnDark: true },
      { name: "Windows", kind: "os", src: tech("windows8-original") },
      { name: "Linux", kind: "os", src: tech("linux-original") },
    ],
  },
];
