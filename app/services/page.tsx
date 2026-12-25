import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import Services from "@/components/Services";

export const metadata = { title: "Services — Sirkwat Digitals" };

export default function ServicesPage() {
  return (
    <SiteShell>
      <Hero eyebrow="Our Services" title="Marketing strategy solutions for you" subtitle="Everything your brand needs to grow online, under one roof." />
      <section className="mx-auto max-w-6xl px-6 py-28"><Services /></section>
    </SiteShell>
  );
}
