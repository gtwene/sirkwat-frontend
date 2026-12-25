import { Suspense } from "react";
import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ProjectsGrid from "@/components/ProjectsGrid";
import { ArrowLink, LilacButton } from "@/components/Arrow";

const growth = [
  { label: "Web Design", pct: 100, bar: "bg-lilac", text: "Custom sites engineered for speed, clarity and conversion." },
  { label: "Social Media", pct: 80, bar: "bg-yellow-100", text: "Personalized campaigns that build brand awareness." },
  { label: "Content Marketing", pct: 90, bar: "bg-blue-100", text: "From blog posts to video, content that speaks directly to users." },
  { label: "Email Marketing", pct: 60, bar: "bg-green-100", text: "Connecting directly with your audience, delivering results." },
];

export default function Home() {
  return (
    <SiteShell>
      <Hero
        eyebrow="Digital Marketing Solutions"
        title={<>Solutions for brands that inspire</>}
        subtitle="Enjoy exclusive benefits and premium, innovative solutions for brands from Sirkwat Digitals."
        cta
      />

      <section className="mx-auto max-w-6xl px-6 py-28">
        <div className="grid gap-6 md:grid-cols-[180px_1fr]">
          <p className="flex items-center gap-3 text-lg"><span className="h-2.5 w-2.5 rounded-full bg-lilac" /> Our Values</p>
          <h2 className="text-2xl font-medium leading-[1.1] tracking-tighter md:text-4xl">
            We are a creative team that believes every design has a story. Our job is to tell that story in the most powerful way possible.
          </h2>
        </div>
        <div className="mt-20 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-medium">Digital-first agency</h3>
            <p className="mt-3 max-w-md text-lg text-muted">Sirkwat Digitals is dedicated to helping brands thrive online. We specialize in web design, branding, SEO and content creation.</p>
            <h3 className="mt-8 text-xl font-medium">Our goal is clear</h3>
            <p className="mt-3 max-w-md text-lg text-muted">As a one-stop shop for digital marketing, we help businesses navigate the online world and build lasting success through strategy.</p>
            <div className="mt-10"><ArrowLink href="/about">Know more about us</ArrowLink></div>
            <div className="mt-16 flex gap-10">
              <div><p className="text-5xl font-medium tracking-tighter">08+</p><p className="text-muted">Team Members</p></div>
              <div className="border-l border-line pl-10"><p className="text-5xl font-medium tracking-tighter">10k</p><p className="text-muted">Happy users</p></div>
            </div>
          </div>
          <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-lilac via-sun/40 to-purple/60" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="text-3xl font-medium leading-[1.05] tracking-tighter md:text-5xl">Marketing strategy<br />solutions for you</h2>
          <div className="max-w-xs">
            <p className="text-muted">Key factors including market trends and the agency’s ability to adapt.</p>
            <div className="mt-6"><LilacButton href="/services">View All Services</LilacButton></div>
          </div>
        </div>
        <div className="mt-16"><Services /></div>
      </section>

      <section className="bg-surface py-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-4xl font-medium tracking-tighter md:text-5xl">Annual Growth</h2>
          <p className="mt-4 text-center text-lg text-muted">Several key factors, including market trends and the agency’s ability to adapt</p>
          <div className="mt-20 grid gap-16 md:grid-cols-2">
            <div>
              <p className="text-6xl font-medium tracking-tighter">79%</p>
              <p className="text-lg text-muted">Growth Rate in 2025</p>
              <div className="mt-16 space-y-[-1px]">
                {growth.map((g) => (
                  <div key={g.label} style={{ width: `${g.pct}%` }} className={`bar-reveal flex justify-between rounded-r-full px-8 py-6 text-lg text-black ${g.bar}`}>
                    <span>{g.label}</span><span>{g.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              {growth.map((g) => (
                <div key={g.label} className="grid grid-cols-2 gap-6 border-t border-line py-8">
                  <div>
                    <span className="rounded-full bg-background px-3 py-1 text-sm">{g.pct}%</span>
                    <p className="mt-3 text-xl font-medium">{g.label}</p>
                  </div>
                  <p className="text-muted">{g.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-28">
        <h2 className="text-center text-4xl font-medium tracking-tighter md:text-5xl">Our Works</h2>
        <p className="mb-16 mt-4 text-center text-lg text-muted">Selected projects across branding, web and marketing</p>
        <Suspense fallback={<p className="text-center text-muted">Loading projects…</p>}>
          <ProjectsGrid limit={4} />
        </Suspense>
        <div className="mt-14 text-center"><LilacButton href="/project">See all projects</LilacButton></div>
      </section>
    </SiteShell>
  );
}
