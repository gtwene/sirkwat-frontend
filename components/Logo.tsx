import Link from "next/link";

export default function Logo({ size = 56 }: { size?: number }) {
  return (
    <Link href="/" className="flex items-center" aria-label="Sirkwat Digitals">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-light.png" alt="Sirkwat" width={size} height={size} className="dark:hidden" style={{ height: size, width: size }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-dark.png" alt="Sirkwat" width={size} height={size} className="hidden dark:block" style={{ height: size, width: size }} />
    </Link>
  );
}
