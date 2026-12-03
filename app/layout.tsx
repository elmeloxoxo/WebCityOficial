import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sora";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { QuoteProvider } from "@/components/quote/QuoteProvider";
import { ThemeProvider, themeInitScript } from "@/components/theme/ThemeProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "WebCity — Transformamos ideas en soluciones digitales",
    template: "%s · WebCity",
  },
  description:
    "WebCity es una startup tecnológica peruana que crea sitios web, apps, tiendas online y sistemas a medida para negocios que quieren crecer. Solicita tu cotización.",
  keywords: [
    "desarrollo web",
    "apps móviles",
    "sistemas a medida",
    "tiendas online",
    "reservas online",
    "WebCity",
    "Perú",
  ],
  authors: [{ name: "WebCity" }],
  creator: "WebCity",
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "WebCity",
    title: "WebCity — Transformamos ideas en soluciones que impulsan el futuro",
    description:
      "Sitios web, apps, tiendas online y sistemas a medida. Convertimos procesos manuales en herramientas simples para tu negocio.",
  },
  twitter: {
    card: "summary_large_image",
    title: "WebCity — Soluciones web y conectividad",
    description:
      "Diseñamos y construimos experiencias digitales que trabajan por tu negocio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090d0b" },
    { media: "(prefers-color-scheme: light)", color: "#f4f8f5" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          id="webcity-theme-init"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body className="font-sans">
        <a
          href="#contenido"
          className="sr-only z-[120] rounded-full bg-mint px-5 py-3 text-[15px] font-semibold text-[#04110a] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Saltar al contenido
        </a>

        <div className="page-bg" aria-hidden="true">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
        </div>

        <ThemeProvider>
          <QuoteProvider>
            <ScrollProgress />
            <Navbar />
            <main id="contenido" tabIndex={-1} className="outline-none">{children}</main>
            <Footer />
          </QuoteProvider>
        </ThemeProvider>

        <span className="sr-only">
          {siteConfig.name} — {siteConfig.tagline}
        </span>
      </body>
    </html>
  );
}
