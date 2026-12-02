import { Mail, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { QuoteButton } from "@/components/quote/QuoteButton";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { siteConfig, whatsappLink } from "@/lib/site";

const contactWhatsApp = whatsappLink(
  "Hola WebCity 👋 Tengo una idea y quiero conversar sobre un proyecto. ¿Podemos coordinar una llamada?",
);

export function FinalCTA() {
  return (
    <section id="contacto" className="relative pb-8 pt-6 md:pb-12">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] border border-fg/[0.09] bg-surface-deep px-6 py-14 text-center sm:px-10 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(44,229,120,0.12),transparent_58%),radial-gradient(ellipse_at_80%_100%,rgba(51,185,248,0.08),transparent_50%)]"
            />
            <div
              aria-hidden="true"
              className="cta-grid pointer-events-none absolute inset-0 opacity-40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fg/[0.055]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-mint/[0.09]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/[0.025] blur-2xl"
            />

            <div className="relative z-10 mx-auto max-w-[780px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/[0.055] py-1.5 pl-2 pr-3.5 backdrop-blur-md">
                <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-mint/10">
                  <span className="absolute h-2 w-2 animate-pulse-soft rounded-full bg-mint/30" />
                  <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_8px_rgba(44,229,120,0.9)]" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-mint/85">
                  Agenda abierta · Hablemos
                </span>
              </span>

              <h2 className="mx-auto mt-6 max-w-[720px] text-balance font-display text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.01] tracking-[-0.05em] text-fg">
                ¿Tienes una idea?{" "}
                <span className="text-gradient">Hagámosla realidad.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-[560px] text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">
                Cuéntanos tu proyecto y encontremos juntos una solución tecnológica. Sin
                fórmulas rígidas ni promesas vacías: escuchamos, pensamos y proponemos.
              </p>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <QuoteButton className="h-[52px] px-7 text-[16px] sm:h-[56px]">
                  Solicitar una cotización
                </QuoteButton>
                <Magnetic>
                  <a
                    href={contactWhatsApp}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary group h-[52px] w-full px-6 text-[15px] sm:h-[56px] sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 text-mint" aria-hidden="true" />
                    Prefiero WhatsApp
                  </a>
                </Magnetic>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-fg/30">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3 w-3 text-mint/60" aria-hidden="true" />
                  Conversación sin compromiso
                </span>
                <span className="h-3 w-px bg-fg/10" aria-hidden="true" />
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3 text-mint/60" aria-hidden="true" />
                  Propuesta clara y a medida
                </span>
                <span className="h-3 w-px bg-fg/10" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-1.5 transition-colors hover:text-fg/60"
                >
                  <Mail className="h-3 w-3" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="pointer-events-none absolute bottom-5 left-6 hidden items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-fg/15 sm:flex">
              <span className="h-px w-8 bg-fg/10" />
              web / apps / sistemas
            </div>
            <div className="pointer-events-none absolute bottom-5 right-6 hidden items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-fg/15 sm:flex">
              hecho con intención
              <span className="h-px w-8 bg-fg/10" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
