import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo size={72} />
          <p className="mt-4 max-w-sm text-muted">
            Sirkwat Digitals — a creative team crafting websites, brands and digital marketing that inspire.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-semibold">Explore</h4>
          <ul className="space-y-2 text-muted">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/project">Projects</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-semibold">Get in touch</h4>
          <ul className="space-y-2 text-muted">
            <li>hello@sirkwatdigitals.com</li>
            <li><Link href="/admin/login">Admin</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-sm text-muted">
        © 2026 Sirkwat Digitals. All rights reserved.
      </div>
    </footer>
  );
}
