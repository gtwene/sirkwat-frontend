import { Suspense } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollReveal from "./ScrollReveal";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<div className="h-[73px] border-b border-line" />}>
        <Navbar />
      </Suspense>
      <main id="main" className="flex-1">{children}</main>
      <Suspense fallback={null}>
        <ScrollReveal />
      </Suspense>
      <Footer />
    </>
  );
}
