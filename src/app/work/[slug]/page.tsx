import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { Reveal } from "@/components/ui/reveal";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project ? `${project.name} Concept | ${project.category}` : "Project concept", description: project ? `${project.description} A fictional ${project.category.toLowerCase()} concept by NYX Productions, presented as spec work.` : "A fictional NYX Productions concept project.", alternates: { canonical: `/work/${slug}/` } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const related = projects.filter((item) => item.slug !== project.slug && item.category === project.category).slice(0, 3);

  return <>
    <section className="page-hero project-detail-hero"><div className="section-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/work/">Work</Link><span>/</span><span>{project.name}</span></div><span className="eyebrow" style={{ display: "block", marginTop: 35 }}>FICTIONAL CONCEPT / SPEC WORK</span><h1>{project.name}</h1><p>{project.description}</p><div className="project-facts"><div><span>Discipline</span><strong>{project.category}</strong></div><div><span>Industry</span><strong>{project.industry}</strong></div><div><span>Project status</span><strong>Independent concept</strong></div></div></div></section>

    <div className="detail-visual" role="img" aria-label={`${project.name} fictional concept visual`} style={{ backgroundImage: `url(/images/${project.image})` }}><span className="detail-visual-label">NYX PRODUCTIONS / CONCEPT STUDY</span></div>

    <section className="project-gallery" aria-label={`${project.name} visual gallery`}><div className="gallery-frame gallery-wide" role="img" aria-label={`${project.name} visual direction, wide view`} style={{ backgroundImage: `url(/images/${project.image})` }} /><div className="gallery-frame gallery-detail" role="img" aria-label={`${project.name} visual direction, detail view`} style={{ backgroundImage: `url(/images/${project.image})` }} /><div className="gallery-note"><span className="eyebrow">VISUAL DIRECTION</span><p>{project.visual}</p><span className="eyebrow">FICTIONAL CONCEPT / SPEC WORK</span></div></section>

    <section className="section"><div className="section-inner inner-intro"><Reveal><span className="eyebrow">THE CREATIVE IDEA</span><h2>{project.name}<br /><em>in a new light.</em></h2></Reveal><Reveal delay={.12}><p>{project.description} This self-initiated concept explores how a clear creative direction can carry through the content and digital experience.</p><span className="eyebrow" style={{ display: "block", marginTop: 25 }}>DIRECTION</span><p>{project.direction}</p><p className="spec-note">This is a fictional exploration. It is not client work and does not imply a commercial result.</p></Reveal></div></section>

    <section className="section services-section"><div className="section-inner inner-intro"><div><span className="eyebrow">CONCEPT DELIVERABLES</span><h2>What this direction explores.</h2></div><div className="pillar-stack">{project.deliverables.map((item, index) => <div className="pillar" key={item}><span className="pillar-index">0{index + 1}</span><strong>{item}</strong></div>)}</div></div></section>

    <section className="section"><div className="section-inner"><div className="section-heading"><div><span className="eyebrow">KEEP EXPLORING</span><h2>More concept work.</h2></div><Link className="text-link" href="/work/"><ArrowLeft size={14} /> All concepts</Link></div>{related.length > 0 ? <div className="project-grid">{related.map((item) => <article className="project-card" key={item.slug}><Link className="project-image" href={`/work/${item.slug}/`}><Image className="project-art" src={`/images/${item.image}`} alt={`${item.name} fictional concept`} width={1200} height={760} loading="lazy" /><span className="concept-stamp">CONCEPT / SPEC WORK</span></Link><div className="project-meta"><div><span className="eyebrow">{item.category} / {item.industry}</span><h3>{item.name}</h3></div><Link className="round-arrow" href={`/work/${item.slug}/`} aria-label={`View ${item.name}`}><ArrowUpRight size={16} /></Link></div></article>)}</div> : <PortfolioGrid compact />}</div></section>

    <section className="final-cta"><span className="eyebrow">A REAL PROJECT STARTS WITH YOUR BRIEF</span><h2>Let&apos;s make something<em>uniquely yours.</em></h2><p>Tell us what you&apos;re working towards and we&apos;ll help make the next step clear.</p><Link className="button button-primary" href="/contact/">Start a project <ArrowUpRight size={15} /></Link></section>
  </>;
}
