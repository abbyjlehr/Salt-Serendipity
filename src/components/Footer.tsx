import Link from "next/link";
import { instagramUrl, navLinks } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-main">
      <div><Logo light /><p className="footer-line">Good things happen when you show up.</p></div>
      <nav aria-label="Footer">
        {navLinks.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}
        <Link href="/contact">Contact</Link>
        <Link href="/event-terms">Event terms</Link>
        <a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
      </nav>
    </div>
    <div className="shell footer-bottom"><span>San Francisco Bay Area</span><span>Founded by Abby Lehr</span><span>© 2026 Salt &amp; Serendipity</span></div>
  </footer>;
}
