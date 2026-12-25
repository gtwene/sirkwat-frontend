import Link from "next/link";
import Cursor from "./Cursor";

export default function Hero({
  eyebrow,
  title,
  subtitle,
  cta = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  cta?: boolean;
}) {
  return (
    <section className="hero-bg relative overflow-hidden text-white">
      <div className="floaty absolute left-[3%] top-[21rem] hidden items-start xl:flex 2xl:left-[6%]">
        <span className="rounded-full bg-sun px-8 py-3 text-2xl font-medium text-black">YOU</span>
        <Cursor color="#fdf200" className="-ml-1 -mt-6" />
      </div>
      <div className="floaty absolute right-[3%] top-[14rem] hidden items-start xl:flex 2xl:right-[6%]">
        <Cursor color="#a566ff" flip className="-mr-1 -mt-3 rotate-[20deg]" />
        <span className="mt-4 rounded-full bg-purple px-8 py-3 text-2xl font-medium text-white">AGENCY</span>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-28 text-center">
        <p className="fadeup text-base">{eyebrow}</p>
        <div className="relative mx-auto mt-6 max-w-4xl">
          <h1 className="fadeup text-4xl font-medium leading-[1.05] tracking-tighter sm:text-5xl md:text-6xl">{title}</h1>
        </div>
        <p className="fadeup mx-auto mt-10 max-w-2xl text-lg text-white/70">{subtitle}</p>
        {cta && (
          <div className="fadeup mt-12 flex items-center justify-center gap-10">
            <Link href="/contact" className="flex items-center gap-6 rounded-lg bg-lilac px-7 py-5 text-base font-medium text-black transition hover:bg-white">
              Let’s Talk <span>↗</span>
            </Link>
            <Link href="/project" className="border-b border-white/50 pb-1 text-base">See Our Works</Link>
          </div>
        )}
        <p className="mt-24 text-base">Brands we’ve grown with</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-4 text-xl font-semibold text-white/35">
          <span>NOVA</span><span>Kairo</span><span>ORBIT</span><span>Lumen</span><span>Zenith</span>
        </div>
      </div>
    </section>
  );
}
