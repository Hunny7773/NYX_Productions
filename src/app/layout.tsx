import type { Metadata } from "next";
import "./nyx.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CinematicBackground } from "@/components/ui/cinematic-background";
import { NyxLoader } from "@/components/ui/nyx-loader";
import { site } from "@/config/site";
import { DM_Sans, Instrument_Serif } from "next/font/google";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "NYX Productions — We Create. We Build. We Grow.", template: "%s — NYX Productions" },
  description: "An independent creative and digital studio bringing video, web and marketing together to help ambitious brands move forward.",
  openGraph: { type: "website", url: site.url, siteName: site.name, title: "NYX Productions — Creative & Digital Studio", description: "We create. We build. We grow.", images: [{ url: "/images/og-card.svg", width: 1200, height: 630, alt: "NYX Productions — Creative & Digital Studio" }] },
  twitter: { card: "summary_large_image", title: "NYX Productions", description: "Creative production, web development and digital growth.", images: ["/images/og-card.svg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top" className={`${dmSans.variable} ${instrumentSerif.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url }) }} />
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
