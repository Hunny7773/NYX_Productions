"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects as sampleProjects, type Project } from "@/data/projects";

const filters = ["All Work", "Video Editing", "Web Development", "Marketing & SEO", "Other"] as const;

export function PortfolioGrid({ compact = false, items = sampleProjects }: { compact?: boolean; items?: Project[] }) {
  const [active, setActive] = useState<(typeof filters)[number]>("All Work");
  const visible = items.filter((project) => active === "All Work" || project.category === active).slice(0, compact ? 3 : undefined);

  return <div className="portfolio-wrap">
    {!compact && <div className="filter-row" role="group" aria-label="Filter projects">{filters.map((filter) => <button key={filter} type="button" className={`filter-button ${active === filter ? "selected" : ""}`} aria-pressed={active === filter} onClick={() => setActive(filter)}>{filter}<span>{filter === "All Work" ? items.length : items.filter((project) => project.category === filter).length}</span></button>)}</div>}
    <div className="project-grid">{visible.map((project, index) => {
      const isConcept = project.isConcept ?? !project.externalUrl;
      const imageStyle = project.imageUrl ? { backgroundImage: `linear-gradient(180deg,rgba(12,11,10,.03),rgba(12,11,10,.12)),url("${project.imageUrl}")` } : undefined;
      const media = project.imageUrl
        ? <div className="project-art project-art-cover" role="img" aria-label={`${project.name} project cover`} style={imageStyle} />
        : project.image
          ? <Image className="project-art" src={`/images/${project.image}`} alt="" width={1200} height={760} loading={!compact && index === 0 ? "eager" : "lazy"} decoding="async" priority={!compact && index === 0} />
          : <div className="project-art project-art-placeholder" aria-hidden="true"><span>{project.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join("")}</span><small>{project.category} / NYX</small></div>;
      const imageContent = <>{media}<span className="concept-stamp">{isConcept ? "CONCEPT / SPEC WORK" : "SELECTED PROJECT"}</span><span className="project-open"><ArrowUpRight size={18} /></span><span className="project-index">{String(index + 1).padStart(2, "0")}</span></>;

      return <article key={project.slug} className={`project-card project-card-${index % 2}`}>
        {project.externalUrl
          ? <a href={project.externalUrl} target="_blank" rel="noreferrer" className="project-image" style={{ "--project-accent": project.accent } as React.CSSProperties} aria-label={`Open ${project.name} project in a new tab`}>{imageContent}</a>
          : <Link href={`/work/${project.slug}/`} className="project-image" style={{ "--project-accent": project.accent } as React.CSSProperties} aria-label={`View ${project.name} concept project`}>{imageContent}</Link>}
        <div className="project-meta"><div><span className="eyebrow">{project.category} <i>·</i> {project.industry}</span><h3>{project.name}</h3></div>
          {project.externalUrl
            ? <a aria-label={`Open ${project.name} project`} href={project.externalUrl} target="_blank" rel="noreferrer" className="round-arrow"><ArrowUpRight size={17} /></a>
            : <Link aria-label={`View ${project.name}`} href={`/work/${project.slug}/`} className="round-arrow"><ArrowUpRight size={17} /></Link>}
        </div>
      </article>;
    })}</div>
  </div>;
}
