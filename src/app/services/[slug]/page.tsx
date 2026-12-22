import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/ui/reveal";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";

type ServiceDetailContent = {
  title: string;
  titleAccent: string;
  introTitle: string;
  intro: string;
  capabilities: [string, string][];
  workflow: string;
  audience: string;
};

const detailContent: Record<string, ServiceDetailContent> = {
  "video-editing": {
    title: "Make every frame",
    titleAccent: "move the story.",
    introTitle: "Editing with a point of view.",
    intro: "A strong edit gives the audience a reason to keep watching. We shape your footage around a clear idea, a considered pace and the format it needs to live in. That may be a single hero video or a set of edits adapted for different channels.",
    capabilities: [
      ["Short-form social video", "Reels, TikTok and Shorts edited for vertical viewing, with a clear opening, clean pacing and captions where they help."],
      ["YouTube and long-form", "Bring interviews, tutorials, podcasts and brand films into a coherent edit with an intentional structure and rhythm."],
      ["Brand and product stories", "Turn a brief and source footage into a focused promotional piece that makes the product, service or point of view clear."],
      ["Podcast and interview editing", "Shape dialogue, tighten pauses, balance audio and prepare full episodes alongside useful short clips."],
      ["Motion, titles and captions", "Add simple graphics, title treatments, subtitles and accessibility-minded captions that support the content."],
      ["Content repurposing", "Plan alternate lengths, crops and platform versions from existing footage, with each cut adapted to its intended use."],
    ],
    workflow: "We confirm the audience, objective, references, footage, format and delivery needs. Then we agree an edit direction, share a review cut, apply the included feedback rounds and export the approved versions.",
    audience: "For businesses, creators and teams with footage or a story that deserves a thoughtful edit.",
  },
  "web-development": {
    title: "Build a website",
    titleAccent: "with a clear job.",
    introTitle: "A useful website starts with clarity.",
    intro: "Your website should help the right visitor understand what you do and what to do next. We plan the content and page structure, create a visual system around your brand, then build a responsive website with maintainable foundations.",
    capabilities: [
      ["Website strategy and structure", "Clarify audiences, page priorities and navigation before design so important information is easy to find."],
      ["Website design and development", "Create a distinctive, responsive business website with considered typography, imagery and useful interactions."],
      ["WordPress websites", "Build or redesign a flexible WordPress site, with a practical editing setup and handover for your team."],
      ["Landing pages", "Give a product, service or campaign a focused page with a clear message, relevant evidence and a direct next step."],
      ["E-commerce experiences", "Plan a clear storefront and product journey, with page layouts that make products and key details easy to understand."],
      ["Search and performance foundations", "Set up clean page structure, metadata, mobile layouts and performance-conscious implementation as part of the build."],
    ],
    workflow: "We map the content and requirements, agree a design direction, build the pages for mobile and desktop, review the work with you, then prepare launch checks and a practical handover.",
    audience: "For businesses that need a new website, a more useful redesign or a campaign page built around a clear goal.",
  },
  "digital-marketing-seo": {
    title: "Help the right people",
    titleAccent: "find your website.",
    introTitle: "Useful marketing begins with a useful site.",
    intro: "Search and digital marketing work best when they connect to a clear offer and a website that can answer the visitor's question. We look at how your site is structured, what people may be searching for and where the path from discovery to enquiry can be made clearer.",
    capabilities: [
      ["Technical SEO review", "Review crawl access, indexation signals, page structure, internal links and technical issues that can make a site harder to understand."],
      ["On-page SEO", "Improve page titles, headings, copy structure, internal links and image context so each important page communicates its purpose clearly."],
      ["Keyword and topic research", "Explore the language your audience uses and map relevant topics to useful pages, without forcing awkward keyword repetition."],
      ["Local SEO foundations", "Improve location and service information, business details and local page clarity for businesses serving specific areas."],
      ["Website content and landing pages", "Plan or refine service pages, useful supporting content and campaign landing pages around real visitor questions."],
      ["Measurement and iteration", "Set up or review appropriate analytics and agree on meaningful indicators such as qualified enquiries, page engagement or search visibility."],
    ],
    workflow: "We learn about the business and its audience, review the current website and available data, agree priority actions, complete the scoped work and set a sensible review point. Search rankings, traffic and sales depend on many factors, so we do not promise specific results.",
    audience: "For teams that want a clearer SEO foundation and a practical plan for improving how their website is discovered and used.",
  },
};

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  const detail = detailContent[slug];
  return {
    title: service?.name ?? "Service",
    description: detail ? `${detail.audience} Explore NYX Productions’ ${service?.name.toLowerCase()} services, process and project scope.` : service?.description,
    alternates: { canonical: `/services/${slug}/` },
  };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  const detail = detailContent[slug];
  if (!service || !detail) notFound();

  const related = projects.filter((project) => project.category === (slug === "video-editing" ? "Video Editing" : slug === "web-development" ? "Web Development" : "Marketing & SEO"));
  return <>
    <section className="page-hero"><div className="section-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/services/">Services</Link><span>/</span><span>{service.short}</span></div><span className="eyebrow" style={{ display: "block", marginTop: 38 }}>{service.number} / {service.short}</span><h1>{detail.title}<br /><em>{detail.titleAccent}</em></h1><p>{service.description}</p><Link className="button button-primary" href={`/contact/?service=${service.slug}`} style={{ marginTop: 20 }}>Talk through your project <ArrowUpRight size={15} /></Link></div></section>

    <section className="section"><div className="section-inner inner-intro"><Reveal><span className="eyebrow">A CLEAR BRIEF, A CONSIDERED RESPONSE</span><h2>{detail.introTitle}</h2></Reveal><Reveal delay={.12}><p>{detail.intro}</p><p className="service-audience">{detail.audience}</p><div className="service-tags">{service.items.map((item) => <span key={item}>{item}</span>)}</div></Reveal></div></section>

    <section className="section services-section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">WHAT WE CAN INCLUDE</span><h2>Made for your brief.</h2></div><p>Every project is scoped to the audience, content, platforms and delivery needs. We agree the work and review points before we begin.</p></Reveal><div className="capability-list">{detail.capabilities.map(([title, copy], i) => <Reveal className="capability" key={title} delay={i * .04}><span>0{i + 1} / CAPABILITY</span><h3>{title}</h3><p>{copy}</p></Reveal>)}</div></div></section>

    <section className="section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">RELATED CONCEPT WORK</span><h2>See the thinking.</h2></div><Link className="text-link" href="/work/">Explore all concepts <ArrowRight size={14} /></Link></Reveal>{related.length ? <div className="project-grid">{related.map((project) => <article className="project-card" key={project.slug}><Link className="project-image" href={`/work/${project.slug}/`}><Image className="project-art" src={`/images/${project.image}`} alt={`${project.name} fictional concept`} width={1200} height={760} loading="lazy" /><span className="concept-stamp">CONCEPT / SPEC WORK</span><span className="detail-visual-label">{project.name} <ArrowUpRight size={14} /></span></Link><div className="project-meta"><div><span className="eyebrow">{project.category} / {project.industry}</span><h3>{project.name}</h3></div></div></article>)}</div> : <PortfolioGrid compact />}</div></section>

    <section className="section process-section"><div className="section-inner inner-intro"><div><span className="eyebrow">HOW THE PROJECT MOVES</span><h2>Clear steps.<br />Shared expectations.</h2></div><div><p>{detail.workflow}</p><p><Check size={15} style={{ color: "var(--nyx-mint)", verticalAlign: "middle", marginRight: 7 }} />Scope, timing, deliverables and review rounds are agreed before work begins.</p></div></div></section>

    <section className="final-cta"><span className="eyebrow">{service.short} / YOUR NEXT STEP</span><h2>Have a project<em>in mind?</em></h2><p>Share the brief, the challenge or the early idea. We&apos;ll help define a practical next step.</p><Link className="button button-primary" href={`/contact/?service=${service.slug}`}>Enquire about this service <ArrowUpRight size={15} /></Link></section>
  </>;
}
