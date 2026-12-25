import type { MetadataRoute } from "next";
import { SITE_URL, getProjects, projectPath } from "@/lib/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "weekly"],
    ["/about", 0.8, "monthly"],
    ["/services", 0.9, "monthly"],
    ["/project", 0.9, "weekly"],
    ["/contact", 0.7, "yearly"],
  ];
  const projects = await getProjects();
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
    })),
    ...projects.map((p) => ({
      url: `${SITE_URL}${projectPath(p)}`,
      lastModified: new Date(p.createdAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
