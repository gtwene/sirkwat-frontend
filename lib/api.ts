const PROD_API = "https://sirkwat-backend.onrender.com";
export const API =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? PROD_API : "http://localhost:4000");

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sirkwatdigitals.com").replace(/\/$/, "");
export const SITE_NAME = "Sirkwat Digitals";

export type Project = {
  id: number;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  liveUrl?: string | null;
  featured: boolean;
  createdAt: string;
};

export type Category = { id: number; name: string; slug: string };

export const imgSrc = (u: string) => (u.startsWith("http") ? u : `${API}${u}`);

export const slugify = (v: string) =>
  v.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** SEO-friendly URL path: /project/12-seo-for-grisy */
export const projectPath = (p: Pick<Project, "id" | "title">) => `/project/${p.id}-${slugify(p.title)}`;

async function get<T>(path: string, fallback: T): Promise<T> {
  try {
    const r = await fetch(`${API}${path}`, { next: { revalidate: 60 } });
    if (!r.ok) return fallback;
    return await r.json();
  } catch {
    return fallback;
  }
}

export const getProjects = () => get<Project[]>("/api/projects", []);
export const getCategories = () => get<Category[]>("/api/categories", []);
export const getProject = (id: number) => get<Project | null>(`/api/projects/${id}`, null);

export const getToken = () => (typeof window === "undefined" ? null : localStorage.getItem("admin_token"));
