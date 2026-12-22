import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "Page not found", description: "The page you are looking for could not be found." };

export default function NotFound() {
  return <section className="not-found"><div><span className="eyebrow">THIS PAGE ISN&apos;T HERE</span><h1>404</h1><p>The link may have moved. Head back to the homepage or explore the work and services.</p><Link className="button button-primary" href="/"><ArrowLeft size={15} /> Back to home</Link><Link className="text-link" href="/work/" style={{ marginLeft: 20 }}>Explore concept work <ArrowUpRight size={14} /></Link></div></section>;
}
