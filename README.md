# NYX Productions

A responsive creative and digital studio website for video editing, web development, website SEO and digital marketing.

## Stack

- Next.js App Router, React and TypeScript
- Tailwind CSS v4 with a custom CSS design system
- Motion for React and Lucide icons
- Static generation for public content pages, with server-rendered admin authentication

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run typecheck` and `npm run build` to check the project.

## Admin access

Open `/admin/` and sign in with `ADMIN_USERNAME` and `ADMIN_PASSWORD`. Use a password with at least 16 characters. For local development, set both values in `.env.local`. `.env.local` is ignored by Git. The committed `.env.example` shows the required settings without containing a secret.

For production, add `ADMIN_USERNAME` and `ADMIN_PASSWORD` as encrypted/sensitive environment variables in the hosting provider, target the production environment, and redeploy. Do not paste the password into public source files or commit it. The session cookie is HTTP-only, same-site, secure in production and expires after six hours. Login checks the request origin, limits attempts in each server process and fails closed when either credential is missing.

The no-cost content editor stores drafts in the current browser and offers JSON backup and restore. It does not publish to the public site or sync between devices. Its login protects the editor route, while the browser-local drafts are not encrypted at rest. A shared live CMS requires a server-side storage service.

## Site content and settings

- Studio URL, email, WhatsApp and social links: `src/config/site.ts`.
- Service pages: `src/data/services.ts`.
- Portfolio concepts: `src/data/projects.ts`. Existing examples are fictional and marked as concept work.
- FAQ copy: `src/data/faq.ts`.
- Shared navigation and progress indicator: `src/components/layout/header.tsx` and `src/components/ui/nyx-loader.tsx`.
- Pointer-responsive background: `src/components/ui/cinematic-background.tsx`.
- Admin editor: `src/components/admin/admin-studio.tsx`.

## Deployment

This project needs a Next.js server runtime for secure admin sessions. Deploy it to the existing Vercel project or another Node.js host. Static-only hosting cannot enforce the admin login. The local content editor remains device-only unless a shared backend is added.

## Contact form

The form prepares a prefilled email or WhatsApp message when a destination is configured. It does not store or send enquiries on its own. Set a real business email or WhatsApp number in `src/config/site.ts` before launch. Keep credentials and other secrets out of that public client configuration.

Page metadata, sitemap, robots, semantic landmarks, skip links, focus styles and reduced-motion support are included.
