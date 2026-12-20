import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailView } from "@/components/ProjectDetailView";
import { projectsData, siteConfig } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: `Project Not Found | ${siteConfig.name}`,
      description: "The requested project could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${project.title} | ${siteConfig.name}`;
  const description = project.description;
  const image = project.image || siteConfig.avatar;

  return {
    title,
    description,
    keywords: [
      project.title,
      ...project.tags,
      project.category,
      "Gaurav Kesh Roushan",
      "project portfolio",
    ],
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: `${siteConfig.url}/projects/${slug}`,
      title,
      description,
      siteName: siteConfig.name,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const sameCategory = projectsData.filter(
    (p) => p.slug !== slug && p.category === project.category
  );
  const others = projectsData.filter(
    (p) => p.slug !== slug && p.category !== project.category
  );
  const relatedProjects = [...sameCategory, ...others].slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    url: `${siteConfig.url}/projects/${project.slug}`,
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
    programmingLanguage: project.tags,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailView project={project} relatedProjects={relatedProjects} />
    </>
  );
}
