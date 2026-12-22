export type ProjectCategory =
  | "fullstack"
  | "systems"
  | "infra"
  | "ai"
  | "frontend"
  | "backend";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  docUrl?: string;
  category: ProjectCategory;
  tags: string[];
  features: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
  description: string;
  achievements: string[];
  keySkills?: string[];
}

export interface OpenSourceItem {
  organization: string;
  repo?: string;
  role: "Contributor" | "Mentor";
  period: string;
  description: string;
  contributions: string[];
  impact?: string[];
  links?: {
    pr?: string;
    repo?: string;
  };
  tech: string[];
}

export interface ClubItem {
  name: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  keySkills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "X" | "Instagram";
  url: string;
  handle: string;
}

export interface ReadItem {
  title: string;
  author: string;
  source: string;
  url: string;
  dateRead: string;
  topic: string;
  takeaway: string;
  current?: boolean;
}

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
  roleLine: "Full-Stack Developer · Backend Systems · Open Source",
  tagline:
    "I'm a Full-stack software developer passionate about building scalable solutions in health tech, AI, and SaaS. I focus on creating robust, production-ready systems that deliver real-world impact.",
  status: "Available for opportunities",
  quickStack: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL"],
};

export const aboutData = {
  eyebrow: "About Me",
  headline: "I design and build meaningful products that solve real problems.",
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
    { title: "Systems", detail: "Scalable & maintainable" },
    { title: "Community", detail: "Mentor & teach" },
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
    { value: "2+", label: "Years Experience" },
    { value: "17", label: "Projects Shipped" },
    { value: "40", label: "Technologies" },
    { value: "80+", label: "Students Mentored" },
  ],
};

export const skillsData: SkillCategory[] = [
  {
    name: "Frontend",
    skills: ["HTML5", "CSS3", "React", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express.js", "Django", "Flask", "REST API", "GraphQL"],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    name: "Programming Languages",
    skills: [
      "C++",
      "C",
      "JavaScript",
      "TypeScript",
      "Golang",
      "Java",
      "Python",
      "R",
    ],
  },
  {
    name: "DevOps / Hosting",
    skills: [
      "Vercel",
      "Netlify",
      "GitHub Actions",
      "Docker",
      "Cloudflare",
      "AWS",
      "GCP",
      "Render",
    ],
  },
  {
    name: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Figma",
      "Webpack",
      "Vite",
      "Postman",
      "Pandas",
      "NumPy",
      "CLion",
      "IntelliJ IDEA",
      "PyCharm",
    ],
  },
  {
    name: "Other",
    skills: ["SEO", "Performance Optimization"],
  },
];

export const projectCategories: {
  value: ProjectCategory | "all";
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "fullstack", label: "Fullstack" },
  { value: "systems", label: "Systems" },
  { value: "infra", label: "Infra" },
  { value: "ai", label: "AI" },
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
];

export const projectsData: ProjectItem[] = [
  {
    id: "shortify-url-shortener",
    slug: "shortify",
    title: "Shortify - Enterprise URL Shortener",
    description:
      "A production-grade, highly scalable URL shortener platform featuring multi-tenant organization workspaces, granular Role-Based Access Control (RBAC), and deep click analytics. Architected to handle high-traffic link redirection with Redis caching, robust security measures, and integrated subscription management.",
    image: "/images/webp/shortify.webp",
    demoUrl: "https://shortify.gkrcoder.me",
    category: "fullstack",
    tags: [
      "Next.js 16",
      "React 19",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Express",
      "Tailwind CSS",
      "Shadcn UI",
      "Framer Motion",
      "Recharts",
      "Razorpay",
      "Sentry",
      "JWT Authentication",
    ],
    features: [
      "Fast & reliable custom URL shortening with Redis-backed caching and rate limiting",
      "Multi-tenant organization workspaces for seamless team collaboration",
      "Granular Role-Based Access Control (Owner, Admin, Member)",
      "Advanced real-time analytics with GeoIP location tracking and device parsing (Recharts, GeoIP, UA-Parser)",
      "Integrated subscription and payment processing via Razorpay",
      "Advanced security with Superadmin 2FA authentication & HttpOnly cookie sessions",
      "Dynamic QR Code generation and PDF report exports for short links",
      "Integrated real-time notification system and transactional emails via Resend",
      "Robust error tracking and performance profiling using Sentry",
    ],
  },
  {
    id: "project-100",
    slug: "redis-rate-limiter-go",
    title: "Rate Limiter (Go + Redis)",
    description:
      "A scalable rate limiting service using Redis to control request throughput in distributed systems.",
    image: "/images/webp/rate-limiter.webp",
    githubUrl: "https://github.com/GauravKesh/rate-limiter",
    docUrl: "https://github.com/GauravKesh/rate-limiter",
    category: "infra",
    tags: ["Go", "Redis", "Backend"],
    features: [
      "Request rate limiting using Redis",
      "Middleware-based integration",
      "Configurable limits and refill rates",
      "Designed for distributed environments",
    ],
  },
  {
    id: "project-102",
    slug: "multithreaded-tcp-server",
    title: "Multithreaded TCP Server",
    description:
      "Concurrent TCP server with thread pool and efficient socket handling.",
    image: "/images/webp/tcp.webp",
    githubUrl: "https://github.com/GauravKesh/cpp-multithreaded-tcp-server",
    docUrl: "https://github.com/GauravKesh/cpp-multithreaded-tcp-server",
    category: "systems",
    tags: ["C++", "Sockets", "Concurrency"],
    features: [
      "Thread pool architecture",
      "Efficient I/O handling",
      "Low latency communication",
    ],
  },
  {
    id: "project-201",
    slug: "api-gateway",
    title: "API Gateway",
    description:
      "A centralized API gateway for handling routing, authentication, and request management in microservices.",
    image: "/images/webp/api_gateway_image.webp",
    githubUrl: "https://github.com/gauravkesh/api_gateway",
    docUrl: "https://github.com/gauravkesh/api_gateway",
    category: "infra",
    tags: ["Node.js", "Express", "Microservices"],
    features: [
      "Centralized request routing",
      "Authentication and middleware support",
      "Basic rate limiting",
      "Proxying requests to backend services/other routes",
    ],
  },
  {
    id: "project-101",
    slug: "custom-document-database",
    title: "Custom Document Database (MongoDB-like)",
    description:
      "Lightweight document-oriented database with in-memory storage and persistence.",
    image: "/images/webp/custom-db.webp",
    githubUrl: "https://github.com/GauravKesh/database",
    docUrl: "https://github.com/GauravKesh/database",
    category: "systems",
    tags: ["C++", "Storage Engine"],
    features: [
      "Flexible schema storage",
      "JSON persistence",
      "Custom query engine",
    ],
  },
  {
    id: "project-103",
    slug: "iot-realtime-security-monitoring",
    title: "IoT Real-Time Security Monitoring",
    description:
      "Edge-based system for real-time monitoring and anomaly detection.",
    image: "/images/png/edge-iot.png",
    githubUrl:
      "https://github.com/GauravKesh/IoT_Real_Time_Security_Monitoring",
    docUrl: "https://github.com/GauravKesh/IoT_Real_Time_Security_Monitoring",
    category: "systems",
    tags: ["IoT", "Edge Computing", "Realtime"],
    features: [
      "Real-time sensor processing",
      "Low latency pipeline",
      "Alerting system",
    ],
  },
  {
    id: "project-0",
    slug: "devmate",
    title: "Devmate",
    description:
      "AI-driven collaboration platform for finding teammates and hackathon collaboration.",
    image: "/images/webp/devmate.webp",
    demoUrl: "https://dev-mate-seven.vercel.app/",
    category: "ai",
    tags: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Firebase",
      "AI/ML",
    ],
    features: [
      "AI teammate matching",
      "Hackathon discovery",
      "Real-time collaboration",
      "Privacy-first communication",
      "Personalized recommendations",
    ],
  },
  {
    id: "project-1",
    slug: "E-Patrol",
    title: "E-Patrol",
    description:
      "Centralized police beat management system with tracking and incident handling.",
    image: "/images/webp/e-patrol.webp",
    demoUrl: "https://e-patrol.vercel.app/",
    githubUrl: "https://github.com/GauravKesh/e-patrol",
    docUrl: "https://github.com/GauravKesh/e-patrol",
    category: "fullstack",
    tags: [
      "React",
      "Node.js",
      "MongoDB",
      "Next.js",
      "Tailwind CSS",
      "REST APIs",
      "GeoTracking",
    ],
    features: [
      "RBAC system",
      "GPS tracking",
      "Incident reporting",
      "Admin dashboard",
      "REST APIs",
    ],
  },
  {
    id: "project-2",
    slug: "Complaint-Management",
    title: "Complaint Management System",
    description:
      "Full-stack complaint management platform with role-based workflows.",
    image: "/images/webp/complaint.webp",
    demoUrl: "https://conciliation-complain.vercel.app/home",
    githubUrl: "https://github.com/GauravKesh/Conciliation-Frontend",
    docUrl: "https://github.com/GauravKesh/Conciliation-Frontend",
    category: "fullstack",
    tags: ["React", "Node.js", "MongoDB", "Next.js"],
    features: [
      "Authentication & authorization",
      "Real-time updates",
      "Admin analytics",
      "Scalable architecture",
    ],
  },
  {
    id: "project-4",
    slug: "URL-Shortner",
    title: "URL Shortener",
    description: "Scalable URL shortening service.",
    image: "/images/webp/gshort.webp",
    demoUrl: "https://gshort.vercel.app/",
    category: "fullstack",
    tags: ["Node.js", "Redis", "MongoDB"],
    features: [
      "Short URL generation",
      "Analytics tracking",
      "Low latency redirects",
    ],
  },
  {
    id: "project-3",
    slug: "GDG-Website",
    title: "GDG-Website",
    description: "Community platform website.",
    image: "/images/webp/gdg.webp",
    demoUrl: "https://gdgpu.vercel.app/",
    githubUrl: "https://github.com/username/social-dashboard",
    docUrl: "https://github.com/username/social-dashboard",
    category: "frontend",
    tags: ["Next.js", "React", "TailwindCSS"],
    features: ["Event tracking", "Team page"],
  },
  {
    id: "project-10",
    slug: "portfolio-v1",
    title: "Portfolio v1",
    description: "Personal portfolio website.",
    image: "/images/webp/portfoliov1.webp",
    demoUrl: "https://pers-portfolio-v1.vercel.app/",
    githubUrl: "https://github.com/GauravKesh/personalPortfolio",
    docUrl: "https://github.com/GauravKesh/personalPortfolio",
    category: "frontend",
    tags: ["React", "Tailwind"],
    features: ["Landing page", "Project showcase"],
  },
  {
    id: "project-5",
    slug: "github-clone",
    title: "Github Clone",
    description: "GitHub profile visualization tool.",
    image: "/images/webp/github.webp",
    demoUrl: "https://searchgithubprofilegkr.vercel.app/",
    githubUrl: "https://github.com/GauravKesh/Github_profile_search",
    docUrl: "https://github.com/GauravKesh/Github_profile_search",
    category: "frontend",
    tags: ["React"],
    features: ["Profile search", "Data visualization"],
  },
  {
    id: "project-6",
    slug: "to-do",
    title: "TO-DO",
    description: "Task management app.",
    image: "/images/webp/todo.webp",
    demoUrl: "https://todo-gkr.vercel.app/",
    githubUrl: "https://github.com/GauravKesh/ToDo",
    docUrl: "https://github.com/GauravKesh/ToDo",
    category: "frontend",
    tags: ["React"],
    features: ["Task tracking"],
  },
  {
    id: "project-7",
    slug: "text-transform",
    title: "Text-Transform",
    description: "Text utility tool.",
    image: "/images/webp/text.webp",
    demoUrl: "https://gauravkesh.github.io/Text-Transform/",
    githubUrl: "https://github.com/GauravKesh/Text-Transform",
    docUrl: "https://github.com/GauravKesh/Text-Transform",
    category: "frontend",
    tags: ["React"],
    features: ["Text transform", "Text analysis"],
  },
  {
    id: "project-8",
    slug: "ui-ux",
    title: "UI-UX",
    description: "UI design practice.",
    image: "/images/webp/ui-ux.webp",
    demoUrl: "https://onyx-mocha.vercel.app/",
    githubUrl: "https://github.com/GauravKesh/onyx",
    docUrl: "https://github.com/GauravKesh/onyx",
    category: "frontend",
    tags: ["HTML", "CSS"],
    features: ["UI components"],
  },
  {
    id: "project-9",
    slug: "portfolio-v0",
    title: "Portfolio-V0",
    description: "First portfolio version.",
    image: "/images/webp/portfoliov0.webp",
    demoUrl: "https://gkrwebdev.vercel.app/",
    githubUrl: "https://github.com/GauravKesh/GauravKesh.github.io",
    docUrl: "https://github.com/GauravKesh/GauravKesh.github.io",
    category: "frontend",
    tags: ["HTML", "CSS"],
    features: ["Basic portfolio"],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    title: "Full Stack Developer Intern",
    company: "Deloitte",
    location: "Bengaluru, Karnataka, India",
    period: "June 2026 - August 2026",
    description: [
      "Contributed to Deloitte's internal enterprise platform, developing scalable features using microservices and micro-frontend architectures.",
      "Built and integrated frontend modules with backend microservices, focusing on modularity, scalability, and seamless application workflows.",
      "Worked with AWS and modern development practices to support application development, testing, debugging, and deployment.",
    ],
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Microservices",
      "Micro Frontends",
      "AWS",
      "REST APIs",
      "Git",
    ],
  },
  {
    title: "SDE Intern",
    company: "CliniChat.ai",
    location: "Rome, Latium, Italy · Remote",
    period: "April 2025 - April 2026",
    description: [
      "Contributing to the development of healthcare SaaS solutions using Django, Next.js, and PostgreSQL.",
      "Implemented secure and scalable REST APIs using Django REST Framework.",
      "Collaborated on full-stack features, integrating MongoDB for document-based storage needs.",
    ],
    skills: [
      "Django",
      "Django REST Framework",
      "Next.js",
      "PostgreSQL",
      "MongoDB",
      "React.js",
      "TypeScript",
      "Git",
    ],
  },
  {
    title: "SDE Intern",
    company: "Eloquente AI",
    location: "Bengaluru, Karnataka, India · Remote",
    period: "February 2025 - April 2025",
    description: [
      "Built and integrated full-stack modules using Django, PostgreSQL, and React.js.",
      "Contributed to RESTful API development and implemented responsive UI with Tailwind CSS.",
      "Participated in code reviews and collaborated on improving frontend performance.",
    ],
    skills: [
      "Django",
      "PostgreSQL",
      "React.js",
      "TypeScript",
      "REST APIs",
      "Tailwind CSS",
    ],
  },
  {
    title: "Full Stack Web Developer Intern",
    company: "Accura Tequipment",
    location: "Bengaluru, Karnataka, India · On-site",
    period: "June 2024 - September 2024",
    description: [
      "Led backend development for a custom LMS using Node.js and MongoDB.",
      "Improved website SEO by 50% and integrated frontend with backend services.",
      "Deployed both frontend and backend and conducted extensive API testing using Postman.",
    ],
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Next.js",
      "TypeScript",
      "React.js",
      "SEO",
      "Tailwind CSS",
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    degree: "Bachelor of Technology in Computer Science and Technology",
    institution: "Presidency University Bengaluru",
    location: "Bengaluru, Karnataka, IN",
    period: "Aug 2023 - Present",
    grade: "8.35 CGPA",
    description:
      "Completed coursework in algorithms, data structures, software engineering, artificial intelligence, machine learning, and finance.",
    achievements: ["CGPA: 8.35", "Participated in IEEE Codethon"],
    keySkills: [
      "Data Structures",
      "Algorithms",
      "AI/ML",
      "Big Data",
      "OOP",
      "Software Engineering",
      "Cryptography",
      "Finance",
    ],
  },
  {
    degree: "Secondary High School, Science (Computer Science)",
    institution: "Kendriya Vidyalaya Karwar",
    location: "Karwar, Karnataka, IN",
    period: "Aug 2020 - Jul 2022",
    grade: "88.8%",
    description:
      "Completed senior secondary education with a focus on science and computer science.",
    achievements: [
      "Grade: 88.8%",
      "School Sports Captain (12th), Vice Captain (11th)",
      "Member of NCC and athletics team",
    ],
    keySkills: ["Team Leadership", "Python", "MySQL", "Decision-Making"],
  },
  {
    degree: "Middle & High School, Science",
    institution: "Kendriya Vidyalaya Karwar",
    location: "Karwar, Karnataka, IN",
    period: "Jun 2015 - Jul 2020",
    description:
      "Completed education from 6th to 10th grade with active participation in sports and Olympiads.",
    achievements: [
      "Won Individual Sports Championship (10th grade)",
      "National Level Athlete (400m & 600m, 2018-19)",
      "Gold Medal - International Maths Olympiad & Art",
      "Member of National Cadet Corps (NCC)",
    ],
  },
];

export const openSourceData: OpenSourceItem[] = [
  {
    organization: "Express.js",
    repo: "expressjs.com",
    role: "Contributor",
    period: "Aug 2025",
    description:
      "Improved Express.js documentation for better developer experience.",
    contributions: [
      "Updated req.is() docs to support array and multiple arguments",
      "Enhanced clarity for API usage",
    ],
    impact: [
      "Merged PR into official Express.js docs",
      "Improved usability for developers working with content-type checks",
    ],
    links: {
      pr: "https://github.com/expressjs/expressjs.com/pull/2042",
    },
    tech: ["JavaScript", "Node.js", "Documentation"],
  },
  {
    organization: "GirlScript Summer of Code (GSSOC)",
    role: "Mentor",
    period: "2024",
    description:
      "Maintained repository and mentored contributors in open source.",
    contributions: [
      "Maintained AI Content Generator repository",
      "Reviewed and merged 10+ feature PRs",
      "Guided contributors on implementation and best practices",
      "Ensured code quality and consistency",
    ],
    impact: ["Improved feature delivery and contributor experience"],
    links: {
      repo: "https://github.com/iamkanhaiyakumar/ai-content-generator",
    },
    tech: ["Open Source", "Mentorship", "Code Review", "GitHub"],
  },
  {
    organization: "Social Winter of Code (SWOC)",
    role: "Mentor",
    period: "2024",
    description:
      "Led contributor support and PR management for open source project.",
    contributions: [
      "Mentored developers and reviewed PRs",
      "Managed and merged feature contributions",
      "Provided technical guidance across features",
    ],
    impact: [
      "Helped deliver multiple features through community contributions",
    ],
    links: {
      repo: "https://github.com/iamkanhaiyakumar/ai-content-generator",
    },
    tech: ["Open Source", "Mentorship", "GitHub"],
  },
];

export const clubsData: ClubItem[] = [
  {
    name: "Google Developer Groups (GDG) On Campus",
    role: "Tech Lead",
    period: "2025 to 2026",
    description:
      "Led technical events and mentored students in AI, web, and embedded systems.",
    highlights: ["Organized 10+ workshops/hackathons", "Mentored 80+ students"],
    keySkills: ["Leadership", "Mentorship", "Event Management"],
  },
];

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

// Placeholder array — no certifications data existed in the original repository.
export const certificationsData: CertificationItem[] = [];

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

// Reading list — add entries here when ready to publish your reads.
export const readsData: ReadItem[] = [
  {
    title: "AI 10X acceleration in 2027",
    author: "Elad Gil (@eladgil)",
    source: "x.com",
    url: "https://x.com/eladgil/status/2133665154470683001",
    dateRead: "Dec 2026",
    topic: "AI",
    takeaway:
      "On exponential frontier AI capability vs. linear real-world adoption, the split between chatbot users and agent-native workflows, and shifts ahead in 2027.",
    current: true,
  },
];
