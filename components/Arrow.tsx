import Link from "next/link";

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-3 border-b border-line pb-1 font-medium">
      {children}
      <span className="flex h-6 w-6 items-center justify-center bg-foreground text-sm text-background">↗</span>
    </Link>
  );
}

export function LilacButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-8 rounded-lg bg-lilac px-7 py-5 text-lg font-medium text-black transition hover:bg-purple hover:text-white">
      {children} <span>↗</span>
    </Link>
  );
}
