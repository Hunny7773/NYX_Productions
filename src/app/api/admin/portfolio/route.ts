import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { Project, ProjectCategory } from "@/data/projects";
import { adminCookieName, isAdminSessionValid } from "@/lib/admin-auth";
import { isPortfolioStorageConfigured, readPublishedPortfolio, writePublishedPortfolio } from "@/lib/portfolio-store";

export const dynamic = "force-dynamic";

const categories: ProjectCategory[] = ["Video Editing", "Web Development", "Marketing & SEO", "Other"];

async function authorized() {
  const store = await cookies();
  return isAdminSessionValid(store.get(adminCookieName)?.value);
}

function errorResponse(message: string, status: number) {
  return NextResponse.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET() {
  if (!await authorized()) return errorResponse("Sign in to manage the portfolio.", 401);
  if (!isPortfolioStorageConfigured()) return errorResponse("Connect a public Vercel Blob store to publish portfolio items.", 503);
  try {
    return NextResponse.json({ projects: await readPublishedPortfolio() }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return errorResponse("Published portfolio items could not be loaded.", 502);
  }
}

export async function POST(request: Request) {
  if (!await authorized()) return errorResponse("Sign in to manage the portfolio.", 401);
  if (!isPortfolioStorageConfigured()) return errorResponse("Connect a public Vercel Blob store to publish portfolio items.", 503);

  try {
    const body: unknown = await request.json();
    const project = normalizeProject(body);
    if (!project) return errorResponse("Add a valid project URL and try again.", 400);
    const current = await readPublishedPortfolio();
    await writePublishedPortfolio([project, ...current.filter((item) => item.slug !== project.slug)]);
    return NextResponse.json({ project }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return errorResponse("The project could not be published. Check the Blob connection and try again.", 502);
  }
}

export async function DELETE(request: Request) {
  if (!await authorized()) return errorResponse("Sign in to manage the portfolio.", 401);
  if (!isPortfolioStorageConfigured()) return errorResponse("Connect a public Vercel Blob store to manage portfolio items.", 503);

  try {
    const body: unknown = await request.json();
    const slug = body && typeof body === "object" && "slug" in body && typeof body.slug === "string" ? body.slug : "";
    if (!slug) return errorResponse("Choose a portfolio item to remove.", 400);
    const current = await readPublishedPortfolio();
    await writePublishedPortfolio(current.filter((item) => item.slug !== slug));
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return errorResponse("The project could not be removed. Check the Blob connection and try again.", 502);
  }
}

function normalizeProject(value: unknown): Project | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  const externalUrl = safeUrl(data.externalUrl);
  if (!externalUrl) return null;

  const hostname = new URL(externalUrl).hostname.replace(/^www\./, "");
  const name = typeof data.name === "string" ? data.name.trim().slice(0, 100) : "";
  const rawSlug = typeof data.slug === "string" && data.slug.trim() ? data.slug : name || hostname.split(".")[0];
  const slug = rawSlug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
  if (!slug) return null;

  const category = categories.includes(data.category as ProjectCategory) ? data.category as ProjectCategory : "Other";
  const imageUrl = typeof data.imageUrl === "string" && data.imageUrl.trim() ? safeUrl(data.imageUrl) ?? "" : "";
  const description = typeof data.description === "string" ? data.description.trim().slice(0, 420) : "";
  const cleanName = name || hostname.split(".")[0].replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

  return {
    slug,
    name: cleanName,
    category,
    industry: "Client project",
    description,
    deliverables: [],
    visual: "",
    image: "",
    imageUrl,
    externalUrl,
    accent: "#d4a46a",
    direction: description,
    isConcept: false,
  };
}

function safeUrl(value: unknown) {
  if (typeof value !== "string" || value.length > 2048) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}
