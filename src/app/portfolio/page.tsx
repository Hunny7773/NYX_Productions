import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { getPublicPortfolio } from "@/lib/portfolio-store";

export const metadata: Metadata = {
  title: "Portfolio | Selected Work & Concepts",
  description: "Selected NYX Productions projects and studio concepts across video editing, web design and digital marketing.",
  alternates: { canonical: "/portfolio/" },
};

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const portfolio = await getPublicPortfolio();
  return <>
    <section className="page-hero portfolio-page-hero"><div className="section-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Portfolio</span></div><span className="eyebrow" style={{ display: "block", marginTop: 38 }}>SELECTED PROJECTS / STUDIO CONCEPTS</span><h1>Thoughtful work.<br /><em>Made to matter.</em></h1><p>Explore selected projects and studio concepts across video, web and digital growth. Each piece is labelled clearly, with live projects linking to their published destination.</p></div></section>
    <section className="section portfolio-page-section"><div className="section-inner"><div className="work-intro"><span className="work-intro-mark">NYX</span><p>Some work begins as a self-initiated study; some is made for a client. Each project tells you which, and where to see more.</p></div><PortfolioGrid items={portfolio} /></div></section>
    <section className="final-cta portfolio-final-cta"><span className="eyebrow">YOUR PROJECT, YOUR STORY</span><h2>Let&apos;s make an idea<em>distinctly yours.</em></h2><p>Share what you&apos;re working on and we&apos;ll help turn the brief into a considered plan.</p><Link className="button button-primary" href="/contact/">Start a project <ArrowUpRight size={15} /></Link></section>
  </>;
}
