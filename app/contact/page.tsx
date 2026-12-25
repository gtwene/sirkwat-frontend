"use client";
import { useState } from "react";
import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import { API } from "@/lib/api";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const r = await fetch(`${API}/api/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!r.ok) throw new Error();
      form.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const field = "w-full border-b border-line bg-transparent py-4 text-lg outline-none focus:border-purple";

  return (
    <SiteShell>
      <Hero eyebrow="Contact" title="Let’s build something great" subtitle="Tell us about your project and we’ll get back to you shortly." />
      <section className="mx-auto max-w-2xl px-6 py-28">
        <form onSubmit={submit} className="space-y-8">
          <input name="name" required placeholder="Your name" className={field} />
          <input name="email" type="email" required placeholder="Email address" className={field} />
          <textarea name="body" required rows={5} placeholder="Tell us about your project" className={field} />
          <button disabled={status === "sending"} className="rounded-lg bg-lilac px-8 py-5 text-lg font-medium text-black transition hover:bg-purple hover:text-white">
            {status === "sending" ? "Sending…" : "Send message ↗"}
          </button>
          {status === "done" && <p className="text-green-600">Thanks! We’ll be in touch.</p>}
          {status === "error" && <p className="text-red-500">Something went wrong. Please try again.</p>}
        </form>
      </section>
    </SiteShell>
  );
}
