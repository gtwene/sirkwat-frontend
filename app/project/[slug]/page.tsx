import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import SiteShell from "@/components/SiteShell";
import { ArrowLink, LilacButton } from "@/components/Arrow";
import { SITE_NAME, SITE_URL, getProject, imgSrc, projectPath } from "@/lib/api";

const idFrom = (slug: string) => Number.parseInt(slug, 10);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const id = idFrom(slug);
  const p = Number.isFinite(id) ? await getProject(id) : null;
  if (!p) return { title: "Project not found", robots: { index: false } };
  const title = `${p.title} — ${p.category}`;
  const description = p.description.slice(0, 160);
  const image = imgSrc(p.imageUrl);
  return {
    title,
    description,
    alternates: { canonical: projectPath(p) },
    openGraph: { type: "article", title, description, url: projectPath(p), images: [{ url: image, alt: p.title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const id = idFrom(slug);
  const p = Number.isFinite(id) ? await getProject(id) : null;
  if (!p) notFound();
  if (slug !== projectPath(p).replace("/project/", "")) permanentRedirect(projectPath(p));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: p.title,
        description: p.description,
        image: imgSrc(p.imageUrl),
        genre: p.category,
        dateCreated: p.createdAt,
        url: `${SITE_URL}${projectPath(p)}`,
        creator: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/project` },
          { "@type": "ListItem", position: 3, name: p.title, item: `${SITE_URL}${projectPath(p)}` },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-6 py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
        <a href="/">Home</a> / <a href="/project">Projects</a> / <span className="text-foreground">{p.title}</span>
      </nav>
      <p className="text-muted">{p.category} · {new Date(p.createdAt).getFullYear()}</p>
      <h1 className="mt-3 text-4xl md:text-5xl">{p.title}</h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imgSrc(p.imageUrl)} alt={`${p.title} — ${p.category} project by ${SITE_NAME}`} className="mt-10 w-full rounded-2xl object-cover" />
      <p className="mt-10 max-w-2xl whitespace-pre-line text-lg text-muted">{p.description}</p>
      <div className="mt-10 flex flex-wrap items-center gap-8">
        {p.liveUrl && (
          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 border-b border-line pb-1 font-medium">
            Visit live site <span className="flex h-6 w-6 items-center justify-center bg-foreground text-sm text-background">↗</span>
          </a>
        )}
        <ArrowLink href="/project">All projects</ArrowLink>
      </div>
      <div className="mt-20 border-t border-line pt-12">
        <h2 className="text-3xl">Want results like this?</h2>
        <div className="mt-6"><LilacButton href="/contact">Let’s Talk</LilacButton></div>
      </div>
    </article>
  );
}

export default function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <SiteShell>
      <Suspense fallback={<div className="mx-auto max-w-4xl px-6 py-32 text-muted">Loading…</div>}>
        <Content params={params} />
      </Suspense>
    </SiteShell>
  );
}
