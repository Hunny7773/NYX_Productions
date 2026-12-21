export type ProjectCategory = "Video Editing" | "Web Development" | "Marketing & SEO";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  industry: string;
  description: string;
  deliverables: string[];
  visual: string;
  image: string;
  accent: string;
  direction: string;
};

export const projects: Project[] = [
  {
    slug: "after-hours", name: "AFTER HOURS", category: "Video Editing", industry: "Lifestyle / Product",
    description: "A cinematic product campaign concept with short-form social content.",
    deliverables: ["Promotional video", "Instagram Reels", "Social media cutdowns"],
    visual: "Premium product cinematography, warm lighting and cinematic close-ups.", image: "after-hours.svg", accent: "#d26b3a", direction: "A tactile, after-dark campaign language built around sculptural light, rich shadows and close-up product details." 
  },
  {
    slug: "form-object", name: "FORM / OBJECT", category: "Web Development", industry: "Lifestyle / E-commerce",
    description: "A premium e-commerce website concept for a contemporary lifestyle brand.",
    deliverables: ["Responsive website", "Product pages", "Shopping experience"],
    visual: "Modern minimalism, refined product imagery and editorial layouts.", image: "form-object.svg", accent: "#7d8b71", direction: "An editorial commerce experience that lets material, craft and clear product storytelling lead." 
  },
  {
    slug: "peakform", name: "PEAKFORM", category: "Video Editing", industry: "Fitness / Sports",
    description: "A high-energy creative campaign concept for a fictional fitness brand.",
    deliverables: ["Long-form YouTube video", "Short-form video edits", "Promotional content"],
    visual: "Dynamic footage, powerful transitions and energetic storytelling.", image: "peakform.svg", accent: "#a84f35", direction: "A punchy visual system, precise pacing and energetic crops designed to carry across formats." 
  },
  {
    slug: "good-day-studio", name: "GOOD DAY STUDIO", category: "Marketing & SEO", industry: "Lifestyle / Hospitality",
    description: "A digital visibility and social media strategy concept for a fictional business.",
    deliverables: ["SEO strategy", "Content planning", "Social media creative direction"],
    visual: "Lifestyle photography, clean brand aesthetics and editorial design.", image: "good-day.svg", accent: "#a97e4d", direction: "A warm and consistent content direction paired with a search foundation for a neighborhood favorite." 
  },
  {
    slug: "solara", name: "SOLARA", category: "Web Development", industry: "Skincare / Beauty",
    description: "A premium website and landing-page concept for a fictional skincare brand.",
    deliverables: ["Landing page", "Responsive website", "Product presentation"],
    visual: "Minimal luxury, warm neutral colors and polished product layouts.", image: "solara.svg", accent: "#ba8c72", direction: "Soft, sun-warmed tones and considered product storytelling give this concept its calm confidence." 
  },
  {
    slug: "common-ground", name: "COMMON GROUND", category: "Marketing & SEO", industry: "Hospitality / Cafe",
    description: "A local digital marketing concept for a fictional hospitality business.",
    deliverables: ["Local SEO strategy", "Social content direction", "Campaign concepts"],
    visual: "Warm hospitality photography and contemporary branding.", image: "common-ground.svg", accent: "#b67a46", direction: "A grounded local-first approach, pairing useful discovery content with an inviting hospitality voice." 
  },
];
