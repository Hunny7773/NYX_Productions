import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";

export const metadata: Metadata = {
  title: "Selected Video, Website & Marketing Concepts",
  description: "Explore fictional NYX Productions concept projects across video editing, website design and digital marketing. Each concept is clearly labelled as spec work.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return <>
    <section className="page-hero"><div className="section-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Work</span></div><span className="eyebrow" style={{ display: "block", marginTop: 38 }}>SELECTED CONCEPTS / 2026</span><h1>Ideas with<br /><em>a point of view.</em></h1><p>Explore fictional concepts across video editing, website design and digital marketing. They show our creative thinking and are clearly labelled as spec work.</p></div></section>
    <section className="section"><div className="section-inner"><div className="work-intro"><span className="work-intro-mark">SPEC</span><p>These projects are independent concept studies. They are not commissioned client work and make no claims about business results.</p></div><PortfolioGrid /></div></section>
    <section className="final-cta"><span className="eyebrow">YOUR PROJECT, YOUR STORY</span><h2>Let&apos;s make an idea<em>distinctly yours.</em></h2><p>Share what you&apos;re working on and we&apos;ll help turn the brief into a considered plan.</p><Link className="button button-primary" href="/contact/">Start a project <ArrowUpRight size={15} /></Link></section>
  </>;
}
