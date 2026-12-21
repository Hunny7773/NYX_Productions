import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
export const metadata: Metadata = { title: "Page Not Found", description: "The page you are looking for could not be found." };
export default function NotFound() { return <section className="not-found"><div><span className="eyebrow">THIS PAGE DIDN’T MAKE THE CUT</span><h1>404</h1><p>Looks like this link took a detour. The good stuff is still just around the corner.</p><Link className="button button-primary" href="/">Back to home <ArrowLeft size={15} /></Link><Link className="text-link" href="/work/" style={{ marginLeft: 20 }}>Explore work <ArrowUpRight size={14} /></Link></div></section>; }
