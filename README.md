# NYX Productions

A complete, responsive creative and digital studio website for NYX Productions. The site brings video editing and production, web development, and digital marketing / SEO together in one premium editorial experience.

## Stack

- Next.js App Router, React and TypeScript
- Tailwind CSS v4 with custom CSS design system
- Motion for React for interface transitions and reveal effects
- Lucide React icons
- Static export for GitHub + Cloudflare Pages

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Validate with `npm run lint`, `npm run typecheck`, and `npm run build`. The production build exports static files to `out/`.

## Update the site

- Brand, canonical URL, email, WhatsApp and social links: `src/config/site.ts`.
- Services and included capabilities: `src/data/services.ts`.
- Portfolio concepts: `src/data/projects.ts`. Projects are fictional and visibly labeled **Concept / Spec Work**. Replace each placeholder concept with real approved work only when available.
- FAQ copy: `src/data/faq.ts`.
- Header and non-blocking route loader: `src/components/layout/header.tsx`.
- Server-rendered footer: `src/components/layout/footer.tsx`.
- Portfolio, FAQ, reveal, and contact interactions are isolated in `src/components/portfolio/`, `src/components/ui/`, and `src/components/forms/` to keep client code route-scoped.
- Global design tokens, responsive layout and reduced-motion behavior: `src/app/globals.css`.
- Images are locally bundled original SVG concept artwork under `public/images/`. Replace with properly licensed, optimized WebP/AVIF photographs when launch assets are ready; update the `image` field for each project in the central data file.

### Contact configuration

Add a working email address in `src/config/site.ts`, or set `whatsappNumber` to the international dialing digits (no `+` or spaces), before launch. The client-side form validates required fields and prepares a prefilled `mailto:` or WhatsApp message when a destination is configured. It does **not** save to a database or send submissions automatically. Do not put secrets in this public client configuration.

Social profile URLs are blank until official NYX profiles are available. The project budget ranges are illustrative enquiry form choices, not advertised prices.

## Static export and Cloudflare Pages

`next.config.ts` uses `output: "export"`, trailing slashes and unoptimized images. Dynamic portfolio and service pages have static params generated from central data. The build output is `out/`.

1. Push this repository to GitHub (production branch `main`).
2. In Cloudflare Pages, connect the GitHub repository.
3. Choose **Next.js (Static HTML Export)**.
4. Build command: `npm run build`.
5. Build output directory: `out`.
6. Deploy; Cloudflare Pages provides a free `pages.dev` address. Set `site.url` to the actual assigned address and rebuild.

Cloudflare Pages will deploy new commits automatically. A custom domain is optional. This site requires no server runtime, paid API, database or paid hosting.

## GitHub setup

Create a repository, then add the project files and push to the `main` branch. `.gitignore` excludes dependencies, Next build output, static output and local environment files. No credentials or private keys belong in this repository.

## SEO and accessibility

Page titles and descriptions are configured per route, with Open Graph defaults, canonical metadata base, sitemap, robots, semantic landmarks, focusable controls, skip link and reduced-motion accommodations. Update `site.url` before deployment. Organization structured data only uses the configured studio name and URL; no contact details or claims are invented.

Page navigation uses a thin, non-blocking progress line; a short branded overlay plays on initial load while server-rendered content remains present in the document. Portfolio cards use local image assets with native lazy loading. Interactive features are split by route/use, and server-rendered page content remains available when JavaScript is unavailable.

## Static hosting limits and future work

The contact form hands off to the visitor’s configured email client or WhatsApp; no server stores the enquiry. User accounts, admin/dashboard functions, file uploads, CMS, enquiry storage, invoices, payments and analytics dashboards require backend infrastructure (for example Supabase and/or Cloudflare Workers) and are intentionally not simulated here.
