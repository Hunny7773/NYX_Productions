import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";

export const metadata: Metadata = { title: "Selected Work", description: "Explore fictional concept and spec work across video editing, web development, marketing and SEO.", alternates: { canonical: "/work/" } };
export default function WorkPage() { return <><section className="page-hero"><div className="section-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Work</span></div><span className="eyebrow" style={{ display: "block", marginTop: 38 }}>SELECTED CONCEPTS / 2026</span><h1>Made to make<br /><em>you look closer.</em></h1><p>A collection of fictional concept projects—explorations in visual storytelling, digital experiences and brand growth. Each is clearly marked as spec work.</p></div></section><section className="section"><div className="section-inner"><PortfolioGrid /></div></section><section className="final-cta"><span className="eyebrow">A THOUGHT STARTS A CONVERSATION</span><h2>Let&apos;s create your<em>next chapter.</em></h2><p>Have an idea or a challenge in mind? We’d love to hear about it.</p><Link className="button button-primary" href="/contact/">Start a project <ArrowUpRight size={15} /></Link></section></>; }
