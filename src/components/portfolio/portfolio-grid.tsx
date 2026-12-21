"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects } from "@/data/projects";

const filters = ["All Work", "Video Editing", "Web Development", "Marketing & SEO"] as const;
export function PortfolioGrid({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState<(typeof filters)[number]>("All Work");
  const reduced = useReducedMotion();
  const visible = projects.filter((project) => active === "All Work" || project.category === active).slice(0, compact ? 3 : undefined);
  return <div className="portfolio-wrap">
    {!compact && <div className="filter-row" role="group" aria-label="Filter projects">{filters.map((filter) => <button key={filter} type="button" className={`filter-button ${active === filter ? "selected" : ""}`} aria-pressed={active === filter} onClick={() => setActive(filter)}>{filter}<span>{filter === "All Work" ? projects.length : projects.filter((project) => project.category === filter).length}</span></button>)}</div>}
    <motion.div layout className="project-grid">{visible.map((project, index) => <motion.article layout key={project.slug} className={`project-card project-card-${index % 2}`} initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .45, delay: reduced ? 0 : index * .06 }}>
      <Link href={`/work/${project.slug}/`} className="project-image" style={{ "--project-accent": project.accent } as React.CSSProperties} aria-label={`View ${project.name} concept project`}><Image className="project-art" src={`/images/${project.image}`} alt="" width={1200} height={760} loading={!compact && index === 0 ? "eager" : "lazy"} decoding="async" priority={!compact && index === 0} /><span className="concept-stamp">CONCEPT / SPEC WORK</span><span className="project-open"><ArrowUpRight size={18} /></span><span className="project-index">0{index + 1}</span></Link>
      <div className="project-meta"><div><span className="eyebrow">{project.category} <i>·</i> {project.industry}</span><h3>{project.name}</h3></div><Link aria-label={`View ${project.name}`} href={`/work/${project.slug}/`} className="round-arrow"><ArrowUpRight size={17} /></Link></div>
    </motion.article>)}</motion.div>
  </div>;
}
