"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { imgSrc, projectPath, type Category, type Project } from "@/lib/api";

export default function ProjectsClient({
  projects,
  categories,
  limit,
  showFilter,
}: {
  projects: Project[];
  categories: Category[];
  limit?: number;
  showFilter: boolean;
}) {
  const [active, setActive] = useState("All");
  const names = useMemo(() => {
    const fromProjects = new Set(projects.map((p) => p.category));
    return categories.map((c) => c.name).filter((n) => fromProjects.has(n));
  }, [projects, categories]);

  const shown = projects.filter((p) => active === "All" || p.category === active).slice(0, limit);

  if (projects.length === 0) return <p className="text-center text-muted">No projects yet — check back soon.</p>;

  return (
    <div>
      {showFilter && names.length > 0 && (
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {["All", ...names].map((n) => (
            <button
              key={n}
              onClick={() => setActive(n)}
              className={`rounded-full border px-5 py-2 text-sm transition ${
                active === n ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-8 md:grid-cols-2">
        {shown.map((p) => (
          <Link key={p.id} href={projectPath(p)} className="group block">
            <div className="overflow-hidden rounded-2xl bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc(p.imageUrl)}
                alt={`${p.title} — ${p.category} project by Sirkwat Digitals`}
                loading="lazy"
                className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-5 flex items-baseline justify-between">
              <h3 className="text-xl font-medium">{p.title}</h3>
              <span className="text-muted">{new Date(p.createdAt).getFullYear()}</span>
            </div>
            <p className="mt-1 text-base text-muted">{p.category}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
