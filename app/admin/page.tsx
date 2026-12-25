"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { API, getToken, imgSrc, type Project } from "@/lib/api";

type Msg = { id: number; name: string; email: string; body: string; createdAt: string };

export default function AdminDashboard() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const headers = useCallback(() => ({ Authorization: `Bearer ${getToken()}` }), []);

  const load = useCallback(async () => {
    const p = await fetch(`${API}/api/projects`).then((r) => r.json());
    setProjects(p);
    const m = await fetch(`${API}/api/messages`, { headers: headers() });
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

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("featured", fd.get("featured") ? "true" : "false");
    setBusy(true);
    const r = await fetch(`${API}/api/projects${editing ? `/${editing.id}` : ""}`, {
      method: editing ? "PUT" : "POST",
      headers: headers(),
      body: fd,
    });
    setBusy(false);
    if (!r.ok) return setNote("Failed to save. Make sure an image is selected.");
    setNote(editing ? "Project updated" : "Project uploaded");
    setEditing(null);
    form.reset();
    load();
  }

  async function remove(id: number) {
    if (!confirm("Delete this project?")) return;
    await fetch(`${API}/api/projects/${id}`, { method: "DELETE", headers: headers() });
    load();
  }

  const field = "w-full rounded-lg border border-line bg-transparent px-4 py-3 outline-none focus:border-purple";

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
        <form key={editing?.id ?? "new"} onSubmit={save} className="space-y-4 self-start rounded-2xl border border-line p-6">
          <h2 className="text-xl font-medium">{editing ? "Edit project" : "Upload new project"}</h2>
          <input name="title" required placeholder="Title" defaultValue={editing?.title} className={field} />
          <input name="category" required placeholder="Category (e.g. Branding - SEO)" defaultValue={editing?.category} className={field} />
          <textarea name="description" required rows={3} placeholder="Description" defaultValue={editing?.description} className={field} />
          <input name="liveUrl" placeholder="Live URL (optional)" defaultValue={editing?.liveUrl ?? ""} className={field} />
          <input name="image" type="file" accept="image/*" required={!editing} className="w-full text-sm" />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="featured" defaultChecked={editing?.featured} /> Featured</label>
          <button disabled={busy} className="w-full rounded-lg bg-lilac py-3 font-medium text-black">{busy ? "Saving…" : editing ? "Save changes" : "Upload project"}</button>
          {editing && <button type="button" onClick={() => setEditing(null)} className="w-full text-sm underline">Cancel edit</button>}
          {note && <p className="text-sm text-muted">{note}</p>}
        </form>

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
                  <div className="mt-3 flex gap-4 text-sm">
                    <button onClick={() => { setEditing(p); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="underline">Edit</button>
                    <button onClick={() => remove(p.id)} className="text-red-500 underline">Delete</button>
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
