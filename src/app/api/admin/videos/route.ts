import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { adminCookieName, isAdminSessionValid } from "@/lib/admin-auth";
import { isPortfolioStorageConfigured } from "@/lib/portfolio-store";
import { readPublishedVideos, writePublishedVideos, type VideoFormat, type VideoProject } from "@/lib/video-store";

export const dynamic = "force-dynamic";

async function authorized() {
  const store = await cookies();
  return isAdminSessionValid(store.get(adminCookieName)?.value);
}

function errorResponse(message: string, status: number) {
  return NextResponse.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET() {
  if (!await authorized()) return errorResponse("Sign in to manage videos.", 401);
  if (!isPortfolioStorageConfigured()) return errorResponse("Connect a public Vercel Blob store to publish videos.", 503);
  try {
    return NextResponse.json({ videos: await readPublishedVideos() }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return errorResponse("Published videos could not be loaded.", 502);
  }
}

export async function POST(request: Request) {
  if (!await authorized()) return errorResponse("Sign in to manage videos.", 401);
  if (!isPortfolioStorageConfigured()) return errorResponse("Connect a public Vercel Blob store to publish videos.", 503);
  try {
    const body: unknown = await request.json();
    const video = normalizeVideo(body);
    if (!video) return errorResponse("Add a title, valid video link, format and tag.", 400);
    const current = await readPublishedVideos();
    await writePublishedVideos([video, ...current.filter((item) => item.id !== video.id)]);
    return NextResponse.json({ video }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return errorResponse("The video could not be published. Check the Blob connection and try again.", 502);
  }
}

export async function DELETE(request: Request) {
  if (!await authorized()) return errorResponse("Sign in to manage videos.", 401);
  if (!isPortfolioStorageConfigured()) return errorResponse("Connect a public Vercel Blob store to manage videos.", 503);
  try {
    const body: unknown = await request.json();
    const id = body && typeof body === "object" && "id" in body && typeof body.id === "string" ? body.id : "";
    if (!id) return errorResponse("Choose a video to remove.", 400);
    const current = await readPublishedVideos();
    await writePublishedVideos(current.filter((item) => item.id !== id));
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return errorResponse("The video could not be removed. Check the Blob connection and try again.", 502);
  }
}

function normalizeVideo(value: unknown): VideoProject | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  const title = typeof data.title === "string" ? data.title.trim().slice(0, 100) : "";
  const videoUrl = safeHttpsUrl(data.videoUrl);
  const thumbnailUrl = typeof data.thumbnailUrl === "string" && data.thumbnailUrl.trim() ? safeHttpsUrl(data.thumbnailUrl) : "";
  const format = data.format === "short" || data.format === "long" ? data.format as VideoFormat : null;
  const tag = typeof data.tag === "string" ? data.tag.trim().slice(0, 40) : "";
  if (!title || !videoUrl || !format || !tag || (data.thumbnailUrl && !thumbnailUrl)) return null;
  const rawId = typeof data.id === "string" && data.id.trim() ? data.id : title;
  const id = rawId.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
  if (!id) return null;
  const description = typeof data.description === "string" ? data.description.trim().slice(0, 280) : "";
  return { id, title, videoUrl, thumbnailUrl, format, tag, description };
}

function safeHttpsUrl(value: unknown) {
  if (typeof value !== "string" || value.length > 2048) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}
