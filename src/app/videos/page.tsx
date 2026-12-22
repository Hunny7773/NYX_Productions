import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VideoGrid } from "@/components/videos/video-grid";
import { readPublishedVideos } from "@/lib/video-store";

export const metadata: Metadata = {
  title: "Video Editing & Reels",
  description: "Explore short-form edits, reels and longer video work from NYX Productions.",
  alternates: { canonical: "/videos/" },
};

export const dynamic = "force-dynamic";

export default async function VideosPage() {
  const videos = await readPublishedVideos();
  return <>
    <section className="page-hero video-page-hero"><div className="section-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Video</span></div><span className="eyebrow" style={{ display: "block", marginTop: 38 }}>THE EDIT SUITE / SHORTS / FILMS</span><h1>Good work has<br /><em>a rhythm.</em></h1><p>Reels, short edits and longer films, shaped around the story and made for the way people watch.</p></div></section>
    <section className="section video-page-section"><div className="section-inner"><div className="video-intro"><span>NYX / VIDEO</span><p>Hover to preview, or tap play. Use the filters to move between short edits and longer films.</p></div><VideoGrid videos={videos} /></div></section>
    <section className="final-cta video-final-cta"><span className="eyebrow">HAVE FOOTAGE READY?</span><h2>Let&apos;s find the<em>right cut.</em></h2><p>Tell us about the story, the audience and where the edit needs to live.</p><Link className="button button-primary" href="/contact/?service=video-editing">Talk video with us <ArrowUpRight size={15} /></Link></section>
  </>;
}
