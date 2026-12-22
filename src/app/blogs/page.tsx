import type { Metadata } from "next";
import { BlogsExplorer } from "@/components/BlogsExplorer";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Blogs & Reads | ${siteConfig.name}`,
  description: `Curated engineering articles, papers, threads, and technical reads saved by ${siteConfig.name}.`,
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.url}/blogs`,
    title: `Blogs & Reads | ${siteConfig.name}`,
    description: `Curated engineering articles, papers, threads, and technical reads saved by ${siteConfig.name}.`,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `Blogs & Reads | ${siteConfig.name}`,
    description: `Curated engineering articles, papers, threads, and technical reads saved by ${siteConfig.name}.`,
  },
};

export default function BlogsPage() {
  return <BlogsExplorer />;
}
