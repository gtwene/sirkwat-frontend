"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { API, getToken, imgSrc, type Category, type Project } from "@/lib/api";

type Msg = { id: number; name: string; email: string; body: string; createdAt: string };

export default function AdminDashboard() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [newCat, setNewCat] = useState("");
  const [catNote, setCatNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const headers = useCallback(() => ({ Authorization: `Bearer ${getToken()}` }), []);

  const load = useCallback(async () => {
    const [p, c, m] = await Promise.all([
      fetch(`${API}/api/projects`).then((r) => r.json()),
      fetch(`${API}/api/categories`).then((r) => r.json()),
      fetch(`${API}/api/messages`, { headers: headers() }),
    ]);
    setProjects(Array.isArray(p) ? p : []);
    setCategories(Array.isArray(c) ? c : []);
    if (m.status === 401) {
      localStorage.removeItem("admin_token");
      return router.replace("/admin/login");
    }
    setMessages(await m.json());
  }, [headers, router]);

  useEffect(() => {
    if (!getToken()) router.replace("/admin/login");
    else load();
  }, [load, router]);

  async function addCategory(e: React.FormEvent) {
    e.preventDefault();
    const name = newCat.trim();
    if (!name) return;
    setCatNote("");
    const r = await fetch(`${API}/api/categories`, {
      method: "POST",
      headers: { ...headers(), "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      return setCatNote(err.error || "Could not add category");
    }
    setNewCat("");
    setCatNote(`Added "${name}"`);
    load();
  }

  async function renameCategory(c: Category) {
    const name = prompt("Rename category:", c.name)?.trim();
    if (!name || name === c.name) return;
    const r = await fetch(`${API}/api/categories/${c.id}`, {
      method: "PUT",
      headers: { ...headers(), "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (r.ok) load();
  }

  async function deleteCategory(c: Category) {
    if (!confirm(`Delete category "${c.name}"? Existing projects keep their label.`)) return;
    await fetch(`${API}/api/categories/${c.id}`, { method: "DELETE", headers: headers() });
    load();
  }

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const file = fd.get("image") as File | null;
    if (file && file.size === 0) fd.delete("image");
    fd.set("featured", fd.get("featured") ? "true" : "false");
    setBusy(true);
    setNote("");
    const r = await fetch(`${API}/api/projects${editing ? `/${editing.id}` : ""}`, {
      method: editing ? "PUT" : "POST",
      headers: headers(),
      body: fd,
    });
    setBusy(false);
    if (r.status === 401) {
      localStorage.removeItem("admin_token");
      return router.replace("/admin/login");
    }
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      return setNote(err.error || "Failed to save project.");
    }
    setNote(editing ? "Project updated" : "Project uploaded");
    setEditing(null);
    form.reset();
    load();
  }

  async function remove(id: number) {
    if (!confirm("Delete this project?")) return;
    setNote("");
    const r = await fetch(`${API}/api/projects/${id}`, { method: "DELETE", headers: headers() });
    if (r.status === 401) {
      localStorage.removeItem("admin_token");
      return router.replace("/admin/login");
    }
    if (!r.ok) return setNote("Failed to delete project.");
    if (editing?.id === id) setEditing(null);
    setNote("Project deleted");
    load();
  }

  const field = "w-full rounded-lg border border-line bg-transparent px-4 py-3 outline-none focus:border-purple";
  const categoryOptions =
    editing && !categories.some((c) => c.name === editing.category)
      ? [{ id: -1, name: editing.category, slug: "" }, ...categories]
      : categories;

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <header className="flex items-center justify-between border-b border-line pb-6">
        <div className="flex items-center gap-4"><Logo size={56} /><h1 className="text-2xl font-medium">Admin dashboard</h1></div>
        <div className="flex items-center gap-3">
          <a href="/" className="text-sm underline">View site</a>
          <ThemeToggle />
          <button onClick={() => { localStorage.removeItem("admin_token"); router.push("/admin/login"); }} className="rounded-full border border-line px-4 py-2 text-sm">Log out</button>
        </div>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[380px_1fr]">
        <div className="space-y-8 self-start">
          <div className="space-y-4 rounded-2xl border border-line p-6">
            <h2 className="text-xl font-medium">Categories ({categories.length})</h2>
            <form onSubmit={addCategory} className="flex gap-2">
              <input
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                placeholder="New category (e.g. Branding)"
                className={field}
              />
              <button type="submit" className="shrink-0 rounded-lg bg-foreground px-4 py-3 text-sm font-medium text-background">
                Add
              </button>
            </form>
            {catNote && <p className="text-xs text-muted">{catNote}</p>}
            {categories.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <span key={c.id} className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm">
                    <button type="button" onClick={() => renameCategory(c)} title="Click to rename" className="hover:underline">
                      {c.name}
                    </button>
                    <button type="button" onClick={() => deleteCategory(c)} aria-label={`Delete ${c.name}`} className="text-muted hover:text-red-500">
                      ×
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">Add a category first, then select it below.</p>
            )}
          </div>

          <form key={`${editing?.id ?? "new"}-${categories.length}`} onSubmit={save} className="space-y-4 rounded-2xl border border-line p-6">
            <h2 className="text-xl font-medium">{editing ? "Edit project" : "Upload new project"}</h2>
            <input name="title" required placeholder="Title" defaultValue={editing?.title} className={field} />
            <select name="category" required defaultValue={editing?.category ?? ""} className={field}>
              <option value="" disabled>
                {categoryOptions.length ? "Select category" : "Add a category above first"}
              </option>
              {categoryOptions.map((c) => (
                <option key={c.id} value={c.name} className="bg-background text-foreground">
                  {c.name}
                </option>
              ))}
            </select>
            <textarea name="description" required rows={3} placeholder="Description" defaultValue={editing?.description} className={field} />
            <input name="liveUrl" placeholder="Live URL (optional)" defaultValue={editing?.liveUrl ?? ""} className={field} />
            {editing && (
              <div className="space-y-2">
                <p className="text-xs text-muted">Current image (leave file empty to keep it):</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgSrc(editing.imageUrl)} alt={editing.title} className="aspect-video w-full rounded-lg object-cover" />
              </div>
            )}
            <input name="image" type="file" accept="image/*" required={!editing} className="w-full text-sm" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="featured" defaultChecked={editing?.featured} /> Featured</label>
            <button disabled={busy || categoryOptions.length === 0} className="w-full rounded-lg bg-lilac py-3 font-medium text-black disabled:opacity-50">
              {busy ? "Saving…" : editing ? "Save changes" : "Upload project"}
            </button>
            {editing && <button type="button" onClick={() => setEditing(null)} className="w-full text-sm underline">Cancel edit</button>}
            {note && <p className="text-sm text-muted">{note}</p>}
          </form>
        </div>

        <div>
          <h2 className="mb-4 text-xl font-medium">Projects ({projects.length})</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <div key={p.id} className="overflow-hidden rounded-2xl border border-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgSrc(p.imageUrl)} alt={p.title} className="aspect-video w-full object-cover" />
                <div className="p-4">
                  <p className="font-medium">{p.title}</p>
                  <p className="text-sm text-muted">{p.category}</p>
                  <div className="mt-4 flex gap-3 text-sm">
                    <button
                      type="button"
                      onClick={() => { setEditing(p); setNote(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className="rounded-lg border border-line px-3 py-1.5 font-medium hover:border-foreground"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(p.id)}
                      className="rounded-lg border border-red-500/40 px-3 py-1.5 font-medium text-red-500 hover:bg-red-500 hover:text-white"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className="mb-4 mt-14 text-xl font-medium">Messages ({messages.length})</h2>
          <div className="space-y-3">
            {messages.map((m) => (
              <div key={m.id} className="rounded-2xl border border-line p-4">
                <p className="font-medium">{m.name} <span className="font-normal text-muted">· {m.email}</span></p>
                <p className="mt-1 text-muted">{m.body}</p>
              </div>
            ))}
            {messages.length === 0 && <p className="text-muted">No messages yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
