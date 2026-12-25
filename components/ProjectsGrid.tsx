"use client";
import { useEffect, useState } from "react";
import { getProjects, imgSrc, type Project } from "@/lib/api";

export default function ProjectsGrid({ limit }: { limit?: number }) {
  const [projects, setProjects] = useState<Project[] | null>(null);
  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  if (!projects) return <p className="text-center text-muted">Loading projects…</p>;
  if (projects.length === 0)
    return <p className="text-center text-muted">No projects yet — check back soon.</p>;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {projects.slice(0, limit).map((p) => {
        const card = (
          <>
            <div className="overflow-hidden rounded-2xl bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgSrc(p.imageUrl)} alt={p.title} className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="mt-5 flex items-baseline justify-between">
              <h3 className="text-2xl font-medium">{p.title}</h3>
              <span className="text-muted">{new Date(p.createdAt).getFullYear()}</span>
            </div>
            <p className="mt-1 text-lg text-muted">{p.category}</p>
          </>
        );
        return p.liveUrl ? (
          <a key={p.id} href={p.liveUrl} target="_blank" rel="noreferrer" className="group block">{card}</a>
        ) : (
          <div key={p.id} className="group">{card}</div>
        );
      })}
    </div>
  );
}
