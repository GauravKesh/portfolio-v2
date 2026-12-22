import type { SocialLink } from "./types";

export const siteConfig = {
  name: "Gaurav Kesh Roushan",
  shortName: "GKR",
  role: "Full-Stack Developer",
  url: "https://gkrcoder.me",
  title: "Gaurav Kesh Roushan | Full-Stack Developer",
  description:
    "Portfolio of Gaurav Kesh Roushan — full-stack software developer skilled in React, Next.js, Django, Node.js, TypeScript, Go, and C++. Explore projects, skills, experience, and open-source work.",
  keywords: [
    "full-stack developer portfolio",
    "Gaurav Kesh Roushan",
    "React developer",
    "Next.js portfolio",
    "TypeScript developer",
    "Node.js developer",
    "Django developer",
    "software engineer India",
    "gkrcoder",
  ],
  avatar: "/images/mine/gkrcoder.webp",
  handles: {
    github: "gauravkesh",
    leetcode: "gkrcoder",
    codechef: "gkrcoder",
    codolio: "gkrcoder",
    x: "@gkrcoder_",
    linkedin: "in/gkrcoder",
    instagram: "@gkrcoder",
  },
  resume: {
    // Extracted from src/app/resume/page.tsx (no local PDF file was present in public/)
    previewUrl:
      "https://drive.google.com/file/d/1pVOGsmxc5nutXIUGBe4Xwzw8_1xAu5Np/preview",
    downloadUrl:
      "https://drive.google.com/uc?export=download&id=1pVOGsmxc5nutXIUGBe4Xwzw8_1xAu5Np",
  },
};

export const heroData = {
  name: "Gaurav Kesh Roushan",
  greetingPrefix: "Hi, I'm Gaurav. I build products that",
  headlineAccent: "scale.",
  roleLine: "Full-Stack Developer · Health tech, AI and SaaS",
  tagline:
    "I'm a Full-stack software developer passionate about building scalable solutions in health tech, AI, and SaaS. I focus on creating robust, production-ready systems that deliver real-world impact.",
  status: "Available for opportunities",
  quickStack: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "C++"],
  latestRole: {
    label: "Full Stack Intern, Deloitte",
    period: "Jun to Aug 2026",
  },
};

export const aboutData = {
  eyebrow: "About Me",
  headline: "I design and build meaningful products that solve real problems.",
  shortHeadline: "Product-first engineer.",
  shortBio:
    "I'm a full-stack developer with 2+ years of experience building modern web applications in HealthTech, EdTech and AI, from prototype to scalable production systems.",
  bio: [
    "My work sits at the intersection of product, engineering, and empathy. I start with the user, solve the hard problems, and ship reliable systems that people enjoy using.",
    "I'm a passionate full-stack developer with over 2 years of experience creating modern web applications. My journey in software development started when I built my first website at the age of 15, and I've been hooked ever since.",
  ],
  pillars: [
    "Full Stack Developer building real-world solutions in HealthTech, EdTech, and AI.",
    "End-to-end product development from prototyping to scalable production systems.",
    "Mentor & contributor — helping peers grow through workshops and open source.",
  ],
  principles: [
    { title: "Product-first", detail: "Build what matters" },
    { title: "Systems", detail: "Scalable and maintainable" },
    { title: "Community", detail: "Mentor and teach" },
  ],
  expertise: [
    {
      title: "Frontend",
      stack: "React, Next.js, Tailwind",
      description:
        "Building responsive, accessible interfaces with modern frameworks.",
    },
    {
      title: "Backend",
      stack: "Node.js, Express, APIs",
      description:
        "Creating scalable server-side applications and RESTful APIs.",
    },
    {
      title: "DevOps",
      stack: "CI/CD, AWS, Docker",
      description: "Implementing CI/CD pipelines and cloud infrastructure.",
    },
  ],
  stats: [
    { value: "2+", label: "Years experience", accent: true },
    { value: "17", label: "Projects shipped", accent: false },
    { value: "40", label: "Technologies", accent: false },
    { value: "80+", label: "Students mentored", accent: false },
  ],
};

export const codingProfilesData = [
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/gkrcoder/",
  },
  {
    name: "CodeChef",
    url: "https://www.codechef.com/users/gkrcoder",
  },
  {
    name: "Codolio",
    url: "https://codolio.com/profile/gkrcoder",
  },
];

export const contactData = {
  email: "gkrcoder@gmail.com",
  calUrl: "https://cal.com/gkrcoder/15min",
  phone: "+91 789-291-7825",
  location: "Bengaluru, India",
  availability:
    "I'm currently available for freelance work and full-time positions. If you need help with a project, feel free to reach out!",
  // Web3Forms configuration (extracted from previous ContactSection git history)
  web3formsEndpoint: "https://api.web3forms.com/submit",
  web3formsAccessKey: "e9e6bb07-5d1d-4792-9125-f82ecdeaa341",
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/gauravkesh",
      handle: "@gauravkesh",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/gkrcoder",
      handle: "in/gkrcoder",
    },
    {
      name: "X",
      url: "https://twitter.com/gkrcoder_",
      handle: "@gkrcoder_",
    },
    {
      name: "Instagram",
      url: "https://instagram.com/gkrcoder",
      handle: "@gkrcoder",
    },
  ] satisfies SocialLink[],
};
