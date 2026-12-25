import ProjectsClient from "./ProjectsClient";
import { getCategories, getProjects } from "@/lib/api";

// Server component: projects are rendered into the HTML so search engines can index them.
export default async function ProjectsGrid({ limit, showFilter = false }: { limit?: number; showFilter?: boolean }) {
  const [projects, categories] = await Promise.all([getProjects(), getCategories()]);
  return <ProjectsClient projects={projects} categories={categories} limit={limit} showFilter={showFilter} />;
}
