import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: { default: siteConfig.title, template: "%s | Enrique Emmanuel Jaime" },
  description: siteConfig.description,
  keywords: ["Enrique Emmanuel Jaime", "Analista de Datos", "Data Analyst", "Desarrollador de Software", "Inteligencia Artificial", "Portfolio de datos", "Python", "SQL", "Power BI", "Next.js", "AWS", "Data Engineering", "Tucumán", "Argentina"],
  authors: [{ name: siteConfig.name, url: siteConfig.linkedin }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "es_AR", url: "/", siteName: siteConfig.title, title: siteConfig.title, description: siteConfig.description, images: [{ url: "/og.png", width: 1200, height: 630, alt: "Portfolio de Enrique Emmanuel Jaime" }] },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description, images: ["/og.png"] },
  robots: { index: true, follow: true },
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#070a12" }, { media: "(prefers-color-scheme: light)", color: "#f4f6fb" }] };

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", "@id": `${siteConfig.baseUrl}/#person`, name: siteConfig.name, jobTitle: "Analista de Datos y Desarrollador de Software", url: siteConfig.baseUrl, email: `mailto:${siteConfig.email}`, address: { "@type": "PostalAddress", addressLocality: "Tucumán", addressCountry: "AR" }, sameAs: [siteConfig.github, siteConfig.linkedin], knowsAbout: ["Análisis de Datos", "Desarrollo de Software", "Inteligencia Artificial", "Data Engineering"] },
    { "@type": "WebSite", "@id": `${siteConfig.baseUrl}/#website`, name: siteConfig.title, url: siteConfig.baseUrl, inLanguage: "es-AR", author: { "@id": `${siteConfig.baseUrl}/#person` } },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">{`try{var t=localStorage.getItem('theme');if(t==='light'||(!t&&matchMedia('(prefers-color-scheme:light)').matches))document.documentElement.classList.add('light')}catch(e){}`}</Script>
        <a className="skip-link" href="#main-content">Saltar al contenido</a>
        <Header /><main id="main-content">{children}</main><Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
