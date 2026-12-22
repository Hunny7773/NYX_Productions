import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { site } from "@/config/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services/", "/work/", "/portfolio/", "/videos/", "/about/", "/contact/"];
  return [...staticRoutes.map((route) => ({ url: `${site.url}${route}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: route === "" ? 1 : .7 })), ...services.map((service) => ({ url: `${site.url}/services/${service.slug}/`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: .65 })), ...projects.map((project) => ({ url: `${site.url}/work/${project.slug}/`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: .55 }))];
}
