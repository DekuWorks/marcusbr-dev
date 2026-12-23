import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  FEATURED_PROJECTS,
  RETIRED_PROJECTS,
  getProjectById,
  getProjectMetadata,
} from "@/lib/projects";
import {
  buildBreadcrumbJsonLd,
  buildCreativeWorkJsonLd,
} from "@/lib/seo";
import ProjectDetailContent from "@/components/projects/ProjectDetailContent";
import RetiredProjectNotice from "@/components/projects/RetiredProjectNotice";
import SiteChrome from "@/components/layout/SiteChrome";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...FEATURED_PROJECTS.map((project) => ({ slug: project.id })),
    ...RETIRED_PROJECTS.map((project) => ({ slug: project.id })),
  ];
}

function getRetiredProject(slug: string) {
  return RETIRED_PROJECTS.find((project) => project.id === slug);
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const retired = getRetiredProject(slug);
  if (retired) {
    return {
      title: `${retired.name} retired`,
      description: `${retired.name} is no longer listed on the public MarcusBR.dev portfolio.`,
      robots: { index: false, follow: true },
    };
  }

  const project = getProjectById(slug);
  if (!project) return {};

  const meta = getProjectMetadata(project);

  return {
    title: { absolute: meta.title },
    description: meta.description,
    keywords: project.technologies,
    alternates: { canonical: meta.url },
    openGraph: {
      ...meta.openGraph,
      type: "website",
      siteName: "Marcus Brown Portfolio",
    },
    twitter: meta.twitter,
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const retired = getRetiredProject(slug);

  if (retired) {
    return (
      <SiteChrome>
        <main
          id="main-content"
          tabIndex={-1}
          className="w-full px-4 pt-32 pb-16 outline-none"
        >
          <RetiredProjectNotice project={retired} />
        </main>
      </SiteChrome>
    );
  }

  const project = getProjectById(slug);
  if (!project) notFound();

  const meta = getProjectMetadata(project);
  const jsonLd = [
    buildCreativeWorkJsonLd(project, {
      url: meta.url,
      image: meta.image,
    }),
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Portfolio", path: "/portfolio/" },
      { name: project.name, path: `/projects/${project.id}/` },
    ]),
  ];

  return (
    <SiteChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content" tabIndex={-1} className="w-full pt-24 outline-none">
        <ProjectDetailContent project={project} />
      </main>
    </SiteChrome>
  );
}
