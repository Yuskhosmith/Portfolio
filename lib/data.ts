export const SITE = {
  name: "Yusuf Opoola",
  title: "Yusuf Opoola — Software Engineer",
  description:
    "Yusuf Opoola is a full-stack software engineer based in Nigeria, building web products with TypeScript, React, Next.js and Python/Django.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ysk.vercel.app",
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

export type Experience = {
  title: string;
  company: string;
  date: string;
  employment?: "Part-time" | "Contract" | "Freelance";
};

export const EXPERIENCE: Experience[] = [
  { title: "Software Engineer II", company: "KPMG Nigeria", date: "Oct, 2026 - Present" },
  { title: "Software Engineer", company: "KPMG Nigeria", date: "Sept, 2025 - Sept, 2026" },
  {
    title: "Software Engineer",
    company: "SparkXplorer",
    date: "Jan, 2025 - Sept, 2025",
    employment: "Part-time",
  },
  { title: "Software Engineer", company: "Idealabs Software Limited", date: "Jun, 2025 - Aug, 2025" },
  { title: "Software Engineer", company: "Talnts App", date: "Oct, 2024 - May, 2025" },
  { title: "Software Engineer", company: "Eulav", date: "Feb, 2024 - Oct, 2024" },
  { title: "Full Stack Web and Python Instructor", company: "New Horizons", date: "Jan, 2024 - Oct, 2024" },
  { title: "Full Stack Engineer", company: "Talnts App", date: "Aug, 2023 - Apr, 2024" },
  { title: "Engineering Intern", company: "Chronicles SDC", date: "Jan, 2022 - Aug, 2022" },
];

export const EDUCATION = [
  { school: "MIVA Open University", course: "Masters in Information Technology - AI", date: "Sept, 2026 - Aug, 2027" },
  { school: "Lagos State University", course: "Bsc. Computer Science", date: "Sept, 2018 - May, 2023" },
];

export type Project = {
  tag?: string;
  name: string;
  tagline: string;
  img: string;
  link?: string;
  github?: string;
};

export const PROJECTS: Project[] = [
  {
    tag: "Final Year Project",
    name: "CodeGridX",
    tagline: "A learning management system for programming education.",
    img: "/images/codegridx.png",
    link: "http://yuskhosmith.pythonanywhere.com/",
  },
  {
    tag: "Gig",
    name: "Urge Talks",
    tagline:
      "A subscription based video sharing app that allows speakers share their content to a new audience.",
    img: "/images/urgetalks.png",
    link: "https://urgetalks.com/",
  },
  {
    name: "Email Client",
    tagline:
      "A simple email client app, users can send and receive emails, and also send broadcast/copy of mails.",
    img: "/images/emailclient.png",
    github: "https://github.com/Yuskhosmith/CS50-Web-Programming/tree/master/Project%203",
  },
  {
    name: "Network",
    tagline:
      "A social network where users can follow each other, post, like others' posts, and also edit previous posts.",
    img: "/images/network.png",
    github: "https://github.com/Yuskhosmith/CS50-Web-Programming/tree/master/project4",
  },
  {
    name: "Commerce",
    tagline:
      "An auction website where people can bid for listed items, and also comment on listed items.",
    img: "/images/auctions.png",
    github: "https://github.com/Yuskhosmith/CS50-Web-Programming/tree/master/Project%202",
  },
  {
    name: "Quiz App",
    tagline:
      "A pop quiz app that allows teachers set quiz, and students attempt it by using the quiz id.",
    img: "/images/quizapp.png",
    github: "https://github.com/Yuskhosmith/QuizApp",
  },
];

export type Tech = { name: string; src?: string; icon?: "github"; invertOnDark?: boolean };

const tech = (file: string) => `/tech/${file}.svg`;

export const TECHNOLOGIES: { name: string; items: Tech[] }[] = [
  {
    name: "Development",
    items: [
      { name: "Python", src: tech("python-original") },
      { name: "TypeScript", src: tech("typescript-original") },
      { name: "Next.js", src: tech("nextjs-original"), invertOnDark: true },
      { name: "React.js", src: tech("react-original") },
      { name: "Django", src: tech("django-plain"), invertOnDark: true },
      { name: "HTML5", src: tech("html5-original") },
      { name: "CSS3", src: tech("css3-original") },
      { name: "Tailwind CSS", src: tech("tailwindcss-original") },
      { name: "Sass", src: tech("sass-original") },
      { name: "JavaScript", src: tech("javascript-original") },
      { name: "C", src: tech("c-original") },
      { name: "Postgres", src: tech("postgresql-original") },
      { name: "Git", src: tech("git-original") },
    ],
  },
  {
    name: "Apps",
    items: [
      { name: "VS Code", src: tech("vscode-original") },
      { name: "Figma", src: tech("figma-original") },
    ],
  },
  {
    name: "Services",
    items: [
      { name: "GitHub", icon: "github" },
      { name: "AWS", src: tech("aws"), invertOnDark: true },
      { name: "Heroku", src: tech("heroku-original") },
    ],
  },
  {
    name: "OS",
    items: [
      { name: "macOS", src: tech("apple-original"), invertOnDark: true },
      { name: "Windows", src: tech("windows8-original") },
      { name: "Linux", src: tech("linux-original") },
    ],
  },
];
