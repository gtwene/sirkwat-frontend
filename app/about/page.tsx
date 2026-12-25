import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import { LilacButton } from "@/components/Arrow";

export const metadata = { title: "About — Sirkwat Digitals" };

export default function About() {
  return (
    <SiteShell>
      <Hero eyebrow="About Us" title="Innovative solutions for brands" subtitle="Enjoy exclusive benefits and premium, innovative solutions for brands from Sirkwat Digitals." />
      <section className="mx-auto max-w-6xl px-6 py-28">
        <div className="grid gap-6 md:grid-cols-[180px_1fr]">
          <p className="flex items-center gap-3 text-lg"><span className="h-2.5 w-2.5 rounded-full bg-lilac" /> Our Values</p>
          <h2 className="text-2xl font-medium leading-[1.1] tracking-tighter md:text-4xl">
            We are a creative team that believes every design has a story. Our job is to tell that story in the most powerful way possible.
          </h2>
        </div>
        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {[
            ["Creativity", "Fresh, original ideas that make your brand stand out."],
            ["Strategy", "Every design decision is backed by research and clear goals."],
            ["Results", "We measure success by the growth we deliver for you."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-line p-8">
              <h3 className="text-2xl font-medium">{t}</h3>
              <p className="mt-3 text-muted">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-16"><LilacButton href="/contact">Let’s Talk</LilacButton></div>
      </section>
    </SiteShell>
  );
}
