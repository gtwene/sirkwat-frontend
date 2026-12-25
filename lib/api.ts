const PROD_API = "https://sirkwat-backend.onrender.com";
export const API =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? PROD_API : "http://localhost:4000");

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

export const imgSrc = (u: string) => (u.startsWith("http") ? u : `${API}${u}`);

export async function getProjects(): Promise<Project[]> {
  try {
    const r = await fetch(`${API}/api/projects`, { cache: "no-store" });
    if (!r.ok) return [];
    return await r.json();
  } catch {
    return [];
  }
}

export const getToken = () => (typeof window === "undefined" ? null : localStorage.getItem("admin_token"));
