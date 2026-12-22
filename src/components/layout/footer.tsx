import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";

export function Footer() {
  return <footer className="footer"><div className="footer-top">
    <div><Link href="/" className="brand-lockup footer-brand"><span className="brand-mark">NYX</span><span className="brand-sub">PRODUCTIONS</span></Link><p className="footer-blurb">A small independent studio for video, websites and digital marketing.</p></div>
    <div className="footer-column"><span className="eyebrow">Explore</span><Link href="/portfolio/">Portfolio</Link><Link href="/videos/">Video edits</Link><Link href="/services/">Services</Link><Link href="/about/">Studio</Link></div>
    <div className="footer-column"><span className="eyebrow">Capabilities</span><Link href="/services/video-editing/">Video & production</Link><Link href="/services/web-development/">Web development</Link><Link href="/services/digital-marketing-seo/">Marketing & SEO</Link></div>
    <div className="footer-column"><span className="eyebrow">Start a conversation</span>{site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}<Link href="/contact/">Project enquiry <ArrowUpRight size={13} /></Link></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} NYX Productions.</span><span>Independent by nature. Ambitious by design.</span><a className="back-top" href="#top">Back to top <ArrowUp size={13} /></a></div></footer>;
}
