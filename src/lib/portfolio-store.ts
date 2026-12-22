import "server-only";

import { list, put } from "@vercel/blob";
import { projects as sampleProjects, type Project } from "@/data/projects";

const portfolioPrefix = "nyx/portfolio/";

export function isPortfolioStorageConfigured() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || (process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID));
}

export async function readPublishedPortfolio(): Promise<Project[]> {
  if (!isPortfolioStorageConfigured()) return [];

  const { blobs } = await list({ prefix: portfolioPrefix });
  const latest = blobs.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime())[0];
  if (!latest) return [];

  const response = await fetch(latest.url, { cache: "no-store" });
  if (!response.ok) throw new Error("The published portfolio could not be read from Vercel Blob.");
  const content: unknown = await response.json();
  if (!Array.isArray(content) || !content.every(isProject)) throw new Error("The saved portfolio content is invalid.");
  return content;
}

export async function getPublicPortfolio(): Promise<Project[]> {
  const published = await readPublishedPortfolio();
  const publishedSlugs = new Set(published.map((project) => project.slug));
  return [...published, ...sampleProjects.filter((project) => !publishedSlugs.has(project.slug))];
}

export async function writePublishedPortfolio(projects: Project[]) {
  if (!isPortfolioStorageConfigured()) throw new Error("Vercel Blob storage is not connected.");
  await put(`${portfolioPrefix}${Date.now()}-${crypto.randomUUID()}.json`, JSON.stringify(projects), {
    access: "public",
    addRandomSuffix: false,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== "object") return false;
  const project = value as Partial<Project>;
  return typeof project.slug === "string"
    && typeof project.name === "string"
    && typeof project.category === "string"
    && typeof project.industry === "string"
    && typeof project.description === "string"
    && Array.isArray(project.deliverables)
    && typeof project.visual === "string"
    && typeof project.image === "string"
    && typeof project.accent === "string"
    && typeof project.direction === "string";
}
