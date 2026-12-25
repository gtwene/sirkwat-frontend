"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { API } from "@/lib/api";

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d),
      });
      if (!r.ok) return setError("Invalid email or password");
      const { token } = await r.json();
      localStorage.setItem("admin_token", token);
      router.push("/admin");
    } catch {
      setError("Cannot reach the server");
    }
  }

  const field = "w-full rounded-lg border border-line bg-transparent px-4 py-3 outline-none focus:border-purple";
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="absolute right-6 top-6"><ThemeToggle /></div>
      <form onSubmit={submit} className="w-full max-w-sm space-y-5">
        <div className="flex justify-center"><Logo size={96} /></div>
        <h1 className="text-center text-3xl font-medium">Admin login</h1>
        <input name="email" type="email" required placeholder="Email" className={field} />
        <input name="password" type="password" required placeholder="Password" className={field} />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button className="w-full rounded-lg bg-foreground py-3 font-medium text-background">Sign in</button>
      </form>
    </div>
  );
}
