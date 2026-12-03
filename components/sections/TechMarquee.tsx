import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { technologies } from "@/lib/site";

const rowOne = technologies.slice(0, 8);
const rowTwo = technologies.slice(8);

const stackNotes = ["Rendimiento", "Escalabilidad", "Mantenimiento"];

export function TechMarquee() {
  return (
    <section id="tecnologias" className="relative overflow-hidden border-t border-fg/[0.05] py-24 md:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(51,185,248,0.055),transparent_68%)] blur-2xl" />
      </div>

      <div className="shell relative">
        <div className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <SectionHeading
            eyebrow="06 — Tecnologías"
            title={
              <>
                Herramientas modernas.{" "}
                <span className="text-gradient-soft">Decisiones con criterio.</span>
              </>
            }
            description="Elegimos cada tecnología por el problema que resuelve, no por moda. El resultado: productos rápidos, mantenibles y listos para crecer contigo."
            className="max-w-[740px]"
          />
          <Reveal delay={0.1} className="hidden md:block">
            <div className="rounded-2xl border border-fg/[0.08] bg-fg/[0.02] p-4">
              <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg/30">
                <Sparkles className="h-3 w-3 text-mint" aria-hidden="true" />
                nuestro stack
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {stackNotes.map((note) => (
                  <span
                    key={note}
                    className="flex items-center gap-1 rounded-full border border-fg/[0.07] bg-fg/[0.025] px-2 py-1 font-mono text-[8.5px] text-fg/35"
                  >
                    <Check className="h-2.5 w-2.5 text-mint/70" strokeWidth={3} aria-hidden="true" />
                    {note}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-12 sm:mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent sm:w-32" />
        <p className="sr-only">
          Tecnologías: {technologies.map((tech) => tech.name).join(", ")}.
        </p>

        <div className="marquee-track" aria-hidden="true">
          {[...rowOne, ...rowOne].map((tech, index) => (
            <TechChip key={`${tech.name}-${index}`} tech={tech} />
          ))}
        </div>
        <div className="marquee-track reverse mt-3" aria-hidden="true">
          {[...rowTwo, ...rowTwo].reverse().map((tech, index) => (
            <TechChip key={`${tech.name}-${index}`} tech={tech} />
          ))}
        </div>
      </div>

      <div className="shell relative mt-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="flex items-center gap-2 text-[13px] text-fg/30">
          <span className="h-1 w-1 rounded-full bg-mint" />
          Código propio, documentado y sin dependencias innecesarias.
        </p>
        <a
          href="#proyectos"
          className="group flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-fg/30 transition-colors hover:text-mint"
        >
          ver el stack aplicado
          <ArrowUpRight
            className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}

function TechChip({ tech }: { tech: (typeof technologies)[number] }) {
  return (
    <div className="mx-1.5 flex h-[64px] w-[190px] shrink-0 items-center gap-3 rounded-xl border border-fg/[0.075] bg-fg/[0.022] px-3.5 backdrop-blur-sm transition-colors duration-300 hover:border-fg/[0.16] sm:w-[204px]">
      <span
        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border font-mono text-[10.5px] font-semibold"
        style={{
          color: tech.color,
          borderColor: `${tech.color}24`,
          backgroundColor: `${tech.color}0d`,
        }}
      >
        {tech.mark}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-medium text-fg/65">{tech.name}</span>
        <span className="mt-0.5 block font-mono text-[8.5px] uppercase tracking-[0.12em] text-fg/25">
          {tech.category}
        </span>
      </span>
    </div>
  );
}
