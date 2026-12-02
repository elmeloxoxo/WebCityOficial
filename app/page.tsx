import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Solutions } from "@/components/sections/Solutions";
import { Projects } from "@/components/sections/Projects";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { Blog } from "@/components/sections/Blog";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { siteConfig } from "@/lib/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  description: siteConfig.description,
  email: siteConfig.email,
  slogan: "Transformamos ideas en soluciones que impulsan el futuro",
  areaServed: {
    "@type": "Country",
    name: "Perú",
  },
  knowsAbout: [
    "Desarrollo web",
    "Aplicaciones móviles",
    "Tiendas online",
    "Sistemas de reservas",
    "Paneles administrativos",
    "SEO local",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Hero />
      <About />
      <Services />
      <Solutions />
      <Projects />
      <TechMarquee />
      <Blog />
      <FinalCTA />
    </>
  );
}
