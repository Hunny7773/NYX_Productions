"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import type { VideoProject } from "@/lib/video-store";

type VideoSource = { kind: "embed" | "file"; url: string; host: string } | null;

function getVideoSource(value: string, active: boolean): VideoSource {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    if (url.hostname === "drive.google.com" || url.hostname === "www.drive.google.com") {
      const id = url.pathname.match(/\/file\/d\/([^/]+)/)?.[1] ?? url.searchParams.get("id");
      return id ? { kind: "embed", url: `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview${active ? "?autoplay=1&mute=1" : ""}`, host: "Google Drive" } : null;
    }
    if (url.hostname === "youtu.be" || url.hostname.endsWith("youtube.com")) {
      const id = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v") ?? url.pathname.match(/\/(?:shorts|embed)\/([^/]+)/)?.[1];
      return id ? { kind: "embed", url: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=${active ? 1 : 0}&mute=1&controls=${active ? 1 : 0}&playsinline=1`, host: "YouTube" } : null;
    }
    if (/\.(mp4|webm|mov|m4v)$/i.test(url.pathname)) return { kind: "file", url: url.toString(), host: "video" };
  } catch {
    return null;
  }
  return null;
}

function driveThumbnail(videoUrl: string) {
  try {
    const url = new URL(videoUrl);
    if (url.hostname !== "drive.google.com" && url.hostname !== "www.drive.google.com") return "";
    const id = url.pathname.match(/\/file\/d\/([^/]+)/)?.[1] ?? url.searchParams.get("id");
    return id ? `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w1200` : "";
  } catch {
    return "";
  }
}

function VideoCard({ video, index }: { video: VideoProject; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const previewing = hovered || playing;
  const source = getVideoSource(video.videoUrl, previewing);
  const poster = video.thumbnailUrl || driveThumbnail(video.videoUrl);

  return <article className="video-card" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
    <div className={`video-media ${previewing && source ? "video-media-playing" : ""}`}>
      {poster ? <div className="video-poster" style={{ backgroundImage: `linear-gradient(180deg,rgba(12,11,10,.04),rgba(12,11,10,.25)),url("${poster}")` }} role="img" aria-label={`${video.title} thumbnail`} /> : <div className="video-poster video-poster-placeholder" aria-hidden="true"><span>{video.format === "short" ? "SHORT FILM" : "LONG FORM"}</span><strong>{video.title}</strong><i>NYX / VIDEO EDITING</i></div>}
      {previewing && source?.kind === "embed" && <iframe className="video-preview-frame" src={source.url} title={`${video.title} video preview`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen style={{ pointerEvents: playing ? "auto" : "none" }} />}
      {previewing && source?.kind === "file" && <video className="video-preview-frame" src={source.url} autoPlay muted loop playsInline controls={playing} />}
      {!playing && <button className="video-play-button" type="button" aria-label={`Play ${video.title}`} onFocus={() => setHovered(true)} onClick={() => setPlaying(true)}><Play size={19} fill="currentColor" /></button>}
      {previewing && !playing && <span className="video-preview-label">PREVIEW</span>}
      <span className="video-format-badge">{video.format === "short" ? "SHORT" : "LONG FORM"}</span>
    </div>
    <div className="video-card-copy"><div><span className="video-tag">{video.tag}</span><h2>{video.title}</h2>{video.description && <p>{video.description}</p>}</div>{!source && <a className="video-open-link" href={video.videoUrl} target="_blank" rel="noreferrer" aria-label={`Open ${video.title} video in a new tab`}><ArrowUpRight size={17} /></a>}<span className="video-card-index">{String(index + 1).padStart(2, "0")}</span></div>
  </article>;
}

export function VideoGrid({ videos }: { videos: VideoProject[] }) {
  const [filter, setFilter] = useState<"all" | "short" | "long">("all");
  const visible = videos.filter((video) => filter === "all" || video.format === filter);
  return <div className="video-showreel">
    <div className="video-filter-row" role="group" aria-label="Filter videos by length">{(["all", "short", "long"] as const).map((item) => <button key={item} type="button" className="video-filter" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item === "all" ? "All edits" : item === "short" ? "Short edits" : "Long edits"}<span>{item === "all" ? videos.length : videos.filter((video) => video.format === item).length}</span></button>)}</div>
    {visible.length ? <div className="video-grid">{visible.map((video, index) => <VideoCard key={video.id} video={video} index={index} />)}</div> : <div className="video-empty"><span>THE EDIT SUITE</span><h2>{videos.length ? "No edits in this category yet." : "The first cut is yours to add."}</h2><p>{videos.length ? "Choose another format to see more work." : "Short edits and longer films will appear here as they are published from the studio."}</p></div>}
  </div>;
}
