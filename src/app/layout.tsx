import type { Metadata } from "next";
import "./nyx.css";
import "./premium.css";
import "./studio-refresh.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CinematicBackground } from "@/components/ui/cinematic-background";
import { NyxLoader } from "@/components/ui/nyx-loader";
import { site } from "@/config/site";
import { Manrope, Instrument_Serif } from "next/font/google";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "NYX Productions | Video, Web & Digital Growth", template: "%s | NYX Productions" },
  description: "NYX Productions edits video, builds thoughtful business websites and helps brands improve website SEO and digital marketing.",
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "NYX Productions | Video, Web & Digital Growth",
    description: "Video editing, website design and development, and practical website SEO and digital marketing.",
    images: [{ url: "/images/og-card.svg", width: 1200, height: 630, alt: "NYX Productions | Creative and Digital Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NYX Productions | Video, Web & Digital Growth",
    description: "Video editing, website design and development, and practical website SEO and digital marketing.",
    images: ["/images/og-card.svg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top" className={`${manrope.variable} ${instrumentSerif.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: new URL("/icon.svg", site.url).toString(), ...(Object.values(site.socials).some(Boolean) ? { sameAs: Object.values(site.socials).filter(Boolean) } : {}), ...(site.email ? { email: site.email } : {}) }) }} />
        <NyxLoader />
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">
          {children}
          <CinematicBackground />
        </main>
        <Footer />
      </body>
    </html>
  );
}
