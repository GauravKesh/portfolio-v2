import type { Metadata } from "next";
import { ResumeViewer } from "@/components/ResumeViewer";
import { siteConfig } from "@/data/portfolio";
import { getResumeConfig } from "@/lib/resume";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Resume | ${siteConfig.name}`,
  description: `View and download the resume of ${siteConfig.name}, Full-Stack Developer.`,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.url}/resume`,
    title: `Resume | ${siteConfig.name}`,
    description: `View and download the resume of ${siteConfig.name}.`,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `Resume | ${siteConfig.name}`,
    description: `View and download the resume of ${siteConfig.name}.`,
  },
};

export default function ResumePage() {
  const { previewUrl, downloadUrl } = getResumeConfig();

  return <ResumeViewer previewUrl={previewUrl} downloadUrl={downloadUrl} />;
}
