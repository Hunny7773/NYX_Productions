import "server-only";

import { list, put } from "@vercel/blob";
import { isPortfolioStorageConfigured } from "@/lib/portfolio-store";

export type VideoFormat = "short" | "long";

export type VideoProject = {
  id: string;
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  format: VideoFormat;
  tag: string;
  description: string;
};

const videoPrefix = "nyx/videos/";

export async function readPublishedVideos(): Promise<VideoProject[]> {
  if (!isPortfolioStorageConfigured()) return [];

  const { blobs } = await list({ prefix: videoPrefix });
  const latest = blobs.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime())[0];
  if (!latest) return [];

  const response = await fetch(latest.url, { cache: "no-store" });
  if (!response.ok) throw new Error("The published videos could not be read from Vercel Blob.");
  const content: unknown = await response.json();
  if (!Array.isArray(content) || !content.every(isVideoProject)) throw new Error("The saved video content is invalid.");
  return content;
}

export async function writePublishedVideos(videos: VideoProject[]) {
  if (!isPortfolioStorageConfigured()) throw new Error("Vercel Blob storage is not connected.");
  await put(`${videoPrefix}${Date.now()}-${crypto.randomUUID()}.json`, JSON.stringify(videos), {
    access: "public",
    addRandomSuffix: false,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

function isVideoProject(value: unknown): value is VideoProject {
  if (!value || typeof value !== "object") return false;
  const video = value as Partial<VideoProject>;
  return typeof video.id === "string"
    && typeof video.title === "string"
    && typeof video.videoUrl === "string"
    && typeof video.thumbnailUrl === "string"
    && (video.format === "short" || video.format === "long")
    && typeof video.tag === "string"
    && typeof video.description === "string";
}
