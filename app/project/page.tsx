import { Suspense } from "react";
import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import ProjectsGrid from "@/components/ProjectsGrid";

export const metadata = { title: "Projects — Sirkwat Digitals" };

export default function ProjectPage() {
  return (
    <SiteShell>
      <Hero eyebrow="Our Projects" title="A Collection of Our Finest Projects" subtitle="Enjoy exclusive benefits and premium, innovative solutions for brands from Sirkwat Digitals." />
      <section className="mx-auto max-w-6xl px-6 py-28">
        <Suspense fallback={<p className="text-center text-muted">Loading projects…</p>}>
          <ProjectsGrid showFilter />
        </Suspense>
      </section>
    </SiteShell>
  );
}
