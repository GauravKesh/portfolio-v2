import {
  aboutData,
  clubsData,
  codingProfilesData,
  contactData,
  educationData,
  experienceData,
  openSourceData,
  projectsData,
  siteConfig,
  skillsData,
} from "@/data/portfolio";
import { getResumeConfig } from "@/lib/resume";

const PRIMARY_PROJECT_IDS = [
  "shortify-url-shortener",
  "project-102",
  "project-201",
  "project-0",
  "project-100",
  "project-1",
  "project-2",
  "project-4",
] as const;

/** Builds a comprehensive, freelance-ready llmstxt.org document for `/llm.txt`. */
export function generateLlmsTxt(): string {
  const byId = new Map(projectsData.map((p) => [p.id, p]));
  const primaryProjects = PRIMARY_PROJECT_IDS.map((id) => byId.get(id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const primarySet = new Set<string>(PRIMARY_PROJECT_IDS);
  const remainingProjects = projectsData.filter((p) => !primarySet.has(p.id));

  const formatProjectLine = (p: (typeof projectsData)[number]) => {
    const pageUrl = `${siteConfig.url}/projects/${p.slug}`;
    const links = [
      p.demoUrl ? `Live: ${p.demoUrl}` : null,
      p.githubUrl ? `GitHub: ${p.githubUrl}` : null,
    ]
      .filter(Boolean)
      .join(" | ");
    return `- [${p.title}](${pageUrl}): ${p.description} Stack: ${p.tags.slice(0, 6).join(", ")}.${links ? ` (${links})` : ""}`;
  };

  const experienceLines = experienceData.map(
    (exp) =>
      `- [${exp.company} — ${exp.title}](${siteConfig.url}/#experience): ${exp.period} (${exp.location}). ${exp.description.join(" ")}${exp.skills.length > 0 ? ` Stack: ${exp.skills.join(", ")}.` : ""}`
  );

  const skillLines = skillsData.map(
    (cat) => `- **${cat.name}** (${cat.skills.length}): ${cat.skills.join(", ")}`
  );

  const educationLines = educationData.map(
    (edu) =>
      `- **${edu.institution}** — ${edu.degree} (${edu.period}, ${edu.location}${edu.grade ? `, ${edu.grade}` : ""}): ${edu.description}`
  );

  const leadershipLines = [
    ...clubsData.map(
      (club) =>
        `- **${club.name}** — ${club.role} (${club.period}): ${club.description} Highlights: ${club.highlights.join("; ")}.`
    ),
    ...openSourceData.map((oss) => {
      const url = oss.links?.pr || oss.links?.repo || `${siteConfig.url}/#beyond`;
      return `- [${oss.organization} — ${oss.role} (${oss.period})](${url}): ${oss.description} Contributions: ${oss.contributions.join("; ")}.`;
    }),
  ];

  const { downloadUrl } = getResumeConfig();

  const socialLines = [
    `- [Email](mailto:${contactData.email}): ${contactData.email} (primary inquiry channel; phone available on request).`,
    `- [Schedule a 15-min Call](${contactData.calUrl}): Book an intro or project discovery call via Cal.com.`,
    `- [Resume Page](${siteConfig.url}/resume): Embedded PDF resume viewer.`,
    `- [Resume Download](${downloadUrl}): Direct PDF resume download.`,
    ...contactData.socials.map(
      (s) => `- [${s.name}](${s.url}): ${s.handle}`
    ),
    ...codingProfilesData.map(
      (cp) => `- [${cp.name}](${cp.url}): Algorithmic & competitive programming profile.`
    ),
  ];

  return [
    `# ${siteConfig.name} — Full-Stack & Backend Engineer`,
    "",
    `> Full-stack software developer based in ${contactData.location} (IST / UTC+5:30), available for freelance projects, MVP builds, and contract engineering across SaaS, AI, health tech, and backend systems.`,
    "",
    `${aboutData.bio.join(" ")} Key metrics: 2+ years of engineering experience, ${projectsData.length} shipped projects, 40 technologies, and 80+ students mentored. Direct inquiries: ${contactData.email}.`,
    "",
    "## Freelance Services & Capabilities",
    `- [End-to-End SaaS & MVP Engineering](${siteConfig.url}/#projects): Multi-tenant workspaces, RBAC, authentication (JWT/2FA/HttpOnly cookies), payment gateways (Razorpay), analytics dashboards, and transactional email systems using Next.js, React, TypeScript, Node.js, and PostgreSQL.`,
    `- [Backend APIs & Distributed Infrastructure](${siteConfig.url}/#experience): High-throughput REST & GraphQL APIs, microservices, API gateways, Redis caching, distributed rate limiting, and cloud deployments (AWS, Docker, GitHub Actions, Vercel) in Node.js, Django/DRF, Go, and C++.`,
    `- [AI & HealthTech Product Development](${siteConfig.url}/#about): Production web applications for healthcare SaaS, AI matching/automation platforms, and real-time collaborative tools.`,
    `- [Frontend Craft, Performance & SEO](${siteConfig.url}/#stack): Responsive, accessible interfaces in React, Next.js, and Tailwind CSS with Core Web Vitals optimization and proven SEO improvements (50% website SEO uplift delivered at Accura Tequipment).`,
    "",
    "## Work Experience",
    ...experienceLines,
    "",
    "## Featured Projects",
    ...primaryProjects.map(formatProjectLine),
    "",
    "## Technical Stack",
    ...skillLines,
    "",
    "## Education",
    ...educationLines,
    "",
    "## Leadership & Open Source",
    ...leadershipLines,
    "",
    "## Hire & Contact Links",
    `- [Portfolio Home](${siteConfig.url}/): Interactive Bento portfolio overview.`,
    `- [Contact Form](${siteConfig.url}/#contact): Direct project inquiry form.`,
    ...socialLines,
    "",
    "## Optional",
    ...remainingProjects.map(formatProjectLine),
    "",
  ].join("\n");
}

/** Creates a static Markdown HTTP response for `/llm.txt`. */
export function buildMarkdownResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
