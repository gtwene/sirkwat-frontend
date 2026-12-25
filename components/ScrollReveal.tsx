"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR =
  "main > section:not(.hero-bg) :is(h2, h3, h4, p, img, form > *, .grid > *, .reveal-item), main > section:not(.hero-bg) .bar-reveal";

export default function ScrollReveal() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el, i) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (!el.classList.contains("bar-reveal")) el.classList.add("reveal");
        (el as HTMLElement).style.transitionDelay = `${(i % 4) * 90}ms`;
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [path]);

  return null;
}
