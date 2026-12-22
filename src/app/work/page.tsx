import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { getPublicPortfolio } from "@/lib/portfolio-store";

export const metadata: Metadata = {
  title: "Selected Video, Website & Marketing Concepts",
  description: "Explore fictional NYX Productions concept projects across video editing, website design and digital marketing. Each concept is clearly labelled as spec work.",
  alternates: { canonical: "/work/" },
};

export const dynamic = "force-dynamic";

export default async function WorkPage() {
  const portfolioProjects = await getPublicPortfolio();
  return <>
    <section className="page-hero"><div className="section-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Work</span></div><span className="eyebrow" style={{ display: "block", marginTop: 38 }}>PROJECTS / CONCEPTS / SELECTED WORK</span><h1>Craft, in context.<br /><em>Ideas with intent.</em></h1><p>A collection of studio concepts and selected projects across video, web and digital growth. Every piece is labelled clearly, with live projects linking to their published destination.</p></div></section>
    <section className="section"><div className="section-inner"><div className="work-intro"><span className="work-intro-mark">NYX</span><p>Some work begins as a self-initiated study; some is made for a client. The label on each project tells you which.</p></div><PortfolioGrid items={portfolioProjects} /></div></section>
    <section className="final-cta"><span className="eyebrow">YOUR PROJECT, YOUR STORY</span><h2>Let&apos;s make an idea<em>distinctly yours.</em></h2><p>Share what you&apos;re working on and we&apos;ll help turn the brief into a considered plan.</p><Link className="button button-primary" href="/contact/">Start a project <ArrowUpRight size={15} /></Link></section>
  </>;
}
