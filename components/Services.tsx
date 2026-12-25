"use client";
import { useState } from "react";
import { ArrowLink } from "./Arrow";

const items = [
  { n: "001", chip: "bg-blue-100 text-blue-900", title: "Web Design & Development", text: "Fast, beautiful websites and web apps built to convert visitors into customers.", tags: ["Corporate Website", "E-Commerce", "Web App", "Landing Page"] },
  { n: "002", chip: "bg-yellow-100 text-yellow-900", title: "Brand Identity", text: "Logos, visual systems and guidelines that make your brand unforgettable.", tags: ["Logo", "Guidelines", "Packaging", "Print"] },
  { n: "003", chip: "bg-green-100 text-green-900", title: "Digital Marketing", text: "SEO, social media and content strategy that grow your audience and revenue.", tags: ["SEO", "Social Media", "Content", "Email"] },
];

export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <div className="border-t border-line">
      {items.map((s, i) => (
        <div key={s.n} className="border-b border-line py-6">
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-start gap-6 text-left">
            <span className={`rounded-full px-3 py-1 text-sm ${s.chip}`}>{s.n}</span>
            <span className="flex-1 text-2xl font-medium md:ml-[22%]">{s.title}</span>
            <span className="text-2xl">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && (
            <div className="fadeup mt-6 grid gap-6 md:ml-[22%] md:grid-cols-2">
              <div>
                <p className="max-w-sm text-lg text-muted">{s.text}</p>
                <div className="mt-6"><ArrowLink href="/services">Learn more</ArrowLink></div>
              </div>
              <div className="flex flex-wrap content-start gap-3">
                {s.tags.map((t) => (
                  <span key={t} className="rounded-full border border-line px-4 py-2">{t}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
