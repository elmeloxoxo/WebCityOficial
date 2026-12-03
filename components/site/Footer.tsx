import { ArrowUp, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { QuoteButton } from "@/components/quote/QuoteButton";
import { siteConfig, whatsappLink } from "@/lib/site";

const navPrimary = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Soluciones", href: "#soluciones" },
];

const navSecondary = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Tecnologías", href: "#tecnologias" },
  { label: "Blog", href: "#blog" },
  { label: "Contacto", href: "#contacto" },
];

const footerWhatsApp = whatsappLink(
  "Hola WebCity 👋 Quiero conversar sobre un proyecto. ¿Me pueden ayudar?",
);

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-fg/[0.06] pb-8 pt-14 sm:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(ellipse_at_50%_100%,rgba(44,229,120,0.055),transparent_65%)]"
      />
      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.7fr_0.7fr_1fr] lg:gap-8">
          <div>
            <a href="#inicio" aria-label="WebCity — ir al inicio" className="inline-flex">
              <Logo />
            </a>
            <p className="mt-5 max-w-[290px] text-[15px] leading-relaxed text-fg/35">
              Estudio de desarrollo web, apps y sistemas a medida. Convertimos procesos
              manuales en herramientas simples que hacen crecer negocios.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-fg/[0.07] bg-fg/[0.02] px-3 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-fg/35">
                Disponibles para nuevos proyectos
              </span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg/25">
              Navegación
            </p>
            <ul className="mt-4 space-y-2.5">
              {navPrimary.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-[15px] text-fg/45 transition-colors hover:text-fg"
                  >
                    <span className="h-px w-0 bg-mint transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg/25">
              Explora
            </p>
            <ul className="mt-4 space-y-2.5">
              {navSecondary.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-[15px] text-fg/45 transition-colors hover:text-fg"
                  >
                    <span className="h-px w-0 bg-mint transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg/25">
              Conversemos
            </p>
            <div className="mt-4 space-y-3">
              <a
                href={footerWhatsApp}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2.5 text-[15px] text-fg/45 transition-colors hover:text-fg"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg border border-fg/[0.07] bg-fg/[0.025] text-mint/70 transition-colors group-hover:border-mint/25">
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                </span>
                WhatsApp directo
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center gap-2.5 text-[15px] text-fg/45 transition-colors hover:text-fg"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg border border-fg/[0.07] bg-fg/[0.025] text-mint/70 transition-colors group-hover:border-mint/25">
                  <Mail className="h-3 w-3" aria-hidden="true" />
                </span>
                {siteConfig.email}
              </a>
              <span className="flex items-center gap-2.5 text-[15px] text-fg/35">
                <span className="grid h-7 w-7 place-items-center rounded-lg border border-fg/[0.07] bg-fg/[0.025] text-fg/30">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                </span>
                {siteConfig.location}
              </span>
            </div>
            <div className="mt-5">
              <QuoteButton
                variant="secondary"
                className="h-10 px-4 text-[14px]"
                showArrow={false}
                magnetic={false}
              >
                Solicitar una cotización
              </QuoteButton>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-fg/[0.06] pt-6 sm:flex-row sm:items-center">
          <p className="text-[12px] text-fg/25">
            © 2026 WebCity. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-5">
            <p className="hidden font-mono text-[9.5px] uppercase tracking-[0.14em] text-fg/20 sm:block">
              Hecho con intención en Perú
            </p>
            <a
              href="#inicio"
              className="group flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-fg/30 transition-colors hover:text-mint"
            >
              Volver arriba
              <span className="grid h-6 w-6 place-items-center rounded-full border border-fg/[0.08] transition-colors group-hover:border-mint/30 group-hover:text-mint">
                <ArrowUp className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none mt-10 select-none text-center font-display text-[clamp(4rem,15vw,11rem)] font-semibold leading-[0.72] tracking-[-0.08em] text-fg/[0.025]"
        >
          WEBCITY
        </div>
      </div>
    </footer>
  );
}
