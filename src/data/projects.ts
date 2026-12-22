export type ProjectCategory = "Video Editing" | "Web Development" | "Marketing & SEO" | "Other";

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
  externalUrl?: string;
  imageUrl?: string;
  isConcept?: boolean;
};

export const projects: Project[] = [
  {
    slug: "after-hours",
    name: "AFTER HOURS",
    category: "Video Editing",
    industry: "Lifestyle / Product",
    description: "A fictional product-film concept with a set of short social edits built around one visual idea.",
    deliverables: ["Product film edit", "Vertical social cutdowns", "Captions and title cards"],
    visual: "Sculpted light, close product details and a measured, cinematic pace.",
    image: "after-hours.svg",
    accent: "#f6416c",
    direction: "An after-dark visual language uses rich shadows and warm highlights to give every frame a clear focal point.",
  },
  {
    slug: "form-object",
    name: "FORM / OBJECT",
    category: "Web Development",
    industry: "Lifestyle / E-commerce",
    description: "A fictional e-commerce website concept for a contemporary home and objects label.",
    deliverables: ["Responsive storefront concept", "Product page structure", "Editorial content direction"],
    visual: "Spacious product layouts, tactile colour and concise details support a calm shopping journey.",
    image: "form-object.svg",
    accent: "#32ccbc",
    direction: "An editorial commerce experience gives product photography and material details room to lead while keeping navigation and buying actions clear.",
  },
  {
    slug: "peakform",
    name: "PEAKFORM",
    category: "Video Editing",
    industry: "Fitness / Sports",
    description: "A fictional fitness campaign concept that carries one energetic story across long and short video formats.",
    deliverables: ["Campaign edit concept", "Long-form video structure", "Short-form social cutdowns"],
    visual: "High-contrast training imagery, decisive cuts and a pace shaped around movement.",
    image: "peakform.svg",
    accent: "#0396ff",
    direction: "A punchy visual system and carefully chosen moments show how one footage set can be adapted to different viewing contexts.",
  },
  {
    slug: "good-day-studio",
    name: "GOOD DAY STUDIO",
    category: "Marketing & SEO",
    industry: "Lifestyle / Hospitality",
    description: "A fictional local discovery and content strategy concept for a neighbourhood hospitality brand.",
    deliverables: ["Local search content map", "Service and location page ideas", "Social content direction"],
    visual: "Bright editorial colour, approachable language and a local-first content structure.",
    image: "good-day.svg",
    accent: "#f8d800",
    direction: "This concept connects useful location information with consistent content themes so discovery and brand voice can support each other.",
  },
  {
    slug: "solara",
    name: "SOLARA",
    category: "Web Development",
    industry: "Skincare / Beauty",
    description: "A fictional skincare website concept focused on product education and a considered mobile shopping experience.",
    deliverables: ["Responsive website concept", "Product education layout", "Campaign landing page"],
    visual: "Sunlit colour, tactile product details and a simple page hierarchy.",
    image: "solara.svg",
    accent: "#ea5455",
    direction: "A warm, restrained visual system pairs product storytelling with clear information and a consistent route through the site.",
  },
  {
    slug: "common-ground",
    name: "COMMON GROUND",
    category: "Marketing & SEO",
    industry: "Hospitality / Cafe",
    description: "A fictional website SEO and content concept for a cafe serving a defined local community.",
    deliverables: ["Local SEO foundations", "Useful website content topics", "Campaign and social direction"],
    visual: "Warm hospitality imagery, simple location cues and an inviting editorial tone.",
    image: "common-ground.svg",
    accent: "#7367f0",
    direction: "A local-first approach connects practical visit information, clear menu and service content, and a consistent social voice.",
  },
];
