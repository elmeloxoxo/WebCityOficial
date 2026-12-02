import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  MessageCircle,
  QrCode,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { projects, type Project } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="proyectos" className="section border-t border-fg/[0.05]">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="05 — Proyectos"
            title={
              <>
                Tres negocios, tres problemas.{" "}
                <span className="text-gradient-soft">Una misma obsesión: que funcionen.</span>
              </>
            }
            description="Una muestra de cómo se ve nuestro trabajo en acción: interfaces claras, flujos que resuelven y detalles que hacen que un sistema se sienta simple."
            className="max-w-[760px]"
          />
          <Reveal delay={0.1} className="hidden shrink-0 md:block">
            <div className="flex items-center gap-2 rounded-full border border-fg/[0.08] bg-fg/[0.02] px-3.5 py-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg/30">
              <span className="h-1 w-1 rounded-full bg-mint" />
              pasa el cursor para explorar
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08} className="h-full">
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <SpotlightCard className="h-full p-0">
      <div className="flex items-center justify-between border-b border-fg/[0.055] px-5 py-3.5">
        <span className="flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: project.accent, boxShadow: `0 0 10px ${project.accent}80` }}
          />
          <span className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-fg/30">
            {project.category}
          </span>
        </span>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg/20">
          caso / 0{index + 1}
        </span>
      </div>

      <div className="px-3 pt-3">
        <div className="surface-dark relative h-[258px] overflow-hidden rounded-2xl border border-fg/[0.075] bg-[#08100c]">
          <ProjectPreview project={project} />
          <ProjectPhone project={project} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#07100b]/80 to-transparent" />
          <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-fg/[0.09] bg-[#08110c]/85 px-2.5 py-1.5 backdrop-blur-md">
            <Sparkles className="h-2.5 w-2.5 text-mint" aria-hidden="true" />
            <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-fg/40">
              vista previa interactiva
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[24px] font-medium tracking-[-0.04em] text-fg">
            {project.name}
          </h3>
          <span
            className="grid h-7 w-7 place-items-center rounded-full border transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            style={{
              borderColor: `${project.accent}25`,
              backgroundColor: `${project.accent}0b`,
              color: project.accent,
            }}
          >
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-fg/40">
          {project.description}
        </p>
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-fg/[0.07] bg-fg/[0.025] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-fg/35"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-fg/[0.06] pt-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-fg/20">
            diseño · desarrollo · soporte
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.13em]" style={{ color: `${project.accent}99` }}>
            2026
          </span>
        </div>
      </div>
    </SpotlightCard>
  );
}

function BrowserBar({ label, accent }: { label: string; accent: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-fg/[0.06] px-3 py-2">
      <span className="h-1.5 w-1.5 rounded-full bg-fg/[0.12]" />
      <span className="h-1.5 w-1.5 rounded-full bg-fg/[0.08]" />
      <span className="h-1.5 w-1.5 rounded-full bg-fg/[0.06]" />
      <span className="ml-2 flex flex-1 items-center gap-1.5 rounded-md border border-fg/[0.055] bg-fg/[0.02] px-2 py-1">
        <span className="h-1 w-1 rounded-full" style={{ backgroundColor: accent }} />
        <span className="font-mono text-[6px] tracking-wide text-fg/25">{label}</span>
      </span>
      <span className="font-mono text-[6px] text-fg/15">100%</span>
    </div>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  if (project.id === "nova") return <NovaPreview accent={project.accent} />;
  if (project.id === "vetia") return <VetiaPreview accent={project.accent} />;
  return <MesaPreview accent={project.accent} />;
}

function NovaPreview({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0">
      <BrowserBar label="novabeauty.pe" accent={accent} />
      <div className="relative h-[calc(100%-31px)] overflow-hidden bg-[linear-gradient(140deg,#0c1711,#09100c)] p-3.5">
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-mint/10 blur-3xl"
        />
        <div className="relative flex items-center justify-between">
          <span className="font-display text-[10.5px] font-semibold tracking-[-0.03em] text-fg/85">
            NOVA<span style={{ color: accent }}>.</span>
          </span>
          <div className="flex items-center gap-2">
            {["Servicios", "Equipo", "Contacto"].map((link) => (
              <span key={link} className="text-[6px] text-fg/25">
                {link}
              </span>
            ))}
            <span
              className="rounded-full px-2 py-1 text-[6px] font-semibold text-[#04110a] transition-transform duration-500 group-hover:scale-105"
              style={{ background: `linear-gradient(90deg, ${accent}, #33b9f8)` }}
            >
              Reservar
            </span>
          </div>
        </div>

        <div className="relative mt-5 grid grid-cols-[1.2fr_0.8fr] items-center gap-3">
          <div>
            <p className="font-mono text-[5.5px] uppercase tracking-[0.16em]" style={{ color: `${accent}cc` }}>
              belleza & bienestar
            </p>
            <h4 className="mt-1.5 font-display text-[22px] font-medium leading-[0.98] tracking-[-0.05em] text-fg">
              Tu belleza,
              <br />
              a tu ritmo.
            </h4>
            <p className="mt-2 max-w-[150px] text-[6.5px] leading-relaxed text-fg/30">
              Reserva online, elige a tu profesional favorita y vive una experiencia sin esperas.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span
                className="rounded-full px-2.5 py-1.5 text-[6px] font-semibold text-[#04110a]"
                style={{ background: `linear-gradient(90deg, ${accent}, #33b9f8)` }}
              >
                Reservar cita
              </span>
              <span className="flex items-center gap-1 font-mono text-[5.5px] text-fg/25">
                <CalendarCheck className="h-2 w-2" aria-hidden="true" />
                cupos hoy
              </span>
            </div>
          </div>
          <div className="relative h-[112px] overflow-hidden rounded-xl border border-fg/[0.08] bg-[radial-gradient(circle_at_40%_30%,rgba(44,229,120,0.2),transparent_65%)]">
            <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.04),transparent)]" />
            <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-fg/[0.1]" />
            <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/20 blur-sm" />
            <div className="absolute bottom-2 left-2 right-2 rounded-md border border-fg/[0.08] bg-[#0a120e]/80 p-1.5 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="text-[5.5px] text-fg/45">Próximo cupo</span>
                <span className="font-mono text-[5.5px]" style={{ color: accent }}>
                  10:30
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mt-3 grid grid-cols-3 gap-1.5 border-t border-fg/[0.06] pt-2.5">
          {[
            { title: "Corte & estilo", price: "S/ 60" },
            { title: "Balayage", price: "S/ 120" },
            { title: "Manicure", price: "S/ 45" },
          ].map((service) => (
            <div key={service.title} className="rounded-md border border-fg/[0.055] bg-fg/[0.02] p-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[6px] text-fg/45">{service.title}</span>
                <span className="font-mono text-[5.5px] text-fg/25">{service.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function VetiaPreview({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0">
      <BrowserBar label="app.vetia.pe" accent={accent} />
      <div className="h-[calc(100%-31px)] bg-[#08110d] p-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <span
              className="grid h-5 w-5 place-items-center rounded-md"
              style={{ backgroundColor: `${accent}18`, color: accent }}
            >
              <span className="font-semibold">V</span>
            </span>
            <span className="font-display text-[9.5px] font-medium text-fg/80">Vetia</span>
          </span>
          <span className="rounded-full border border-fg/[0.07] bg-fg/[0.02] px-2 py-1 font-mono text-[5.5px] text-fg/25">
            clínica · turno mañana
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-[0.9fr_1.1fr] gap-2">
          <div className="rounded-lg border border-fg/[0.07] bg-fg/[0.025] p-2.5">
            <div
              className="mx-auto grid h-14 w-14 place-items-center rounded-full border"
              style={{
                borderColor: `${accent}30`,
                backgroundColor: `${accent}0f`,
                color: accent,
              }}
            >
              <span className="font-display text-[21px] font-medium">L</span>
            </div>
            <p className="mt-2 text-center text-[9.5px] font-semibold text-fg/75">Luna</p>
            <p className="text-center font-mono text-[5.5px] text-fg/25">Golden Retriever · 3 años</p>
            <div className="mt-2 space-y-1">
              <div className="flex justify-between">
                <span className="text-[5.5px] text-fg/25">Peso</span>
                <span className="font-mono text-[5.5px] text-fg/55">24 kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[5.5px] text-fg/25">Vacunas</span>
                <span className="font-mono text-[5.5px]" style={{ color: accent }}>
                  al día
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[5.5px] text-fg/25">Dueña</span>
                <span className="font-mono text-[5.5px] text-fg/55">Camila R.</span>
              </div>
            </div>
            <div
              className="mt-2 flex items-center justify-center gap-1 rounded-md py-1 text-[5.5px] font-medium"
              style={{ backgroundColor: `${accent}12`, color: accent }}
            >
              <MessageCircle className="h-2 w-2" aria-hidden="true" />
              Contactar
            </div>
          </div>

          <div className="space-y-2">
            <div className="rounded-lg border border-fg/[0.06] bg-fg/[0.02] p-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[5.5px] uppercase tracking-[0.1em] text-fg/25">
                  Próxima vacuna
                </span>
                <span className="font-mono text-[5.5px]" style={{ color: accent }}>
                  18 dic
                </span>
              </div>
              <p className="mt-1 text-[8px] font-medium text-fg/65">Triple felina · refuerzo</p>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-fg/[0.06]">
                  <span className="block h-full w-[72%] rounded-full" style={{ backgroundColor: accent }} />
                </span>
                <span className="font-mono text-[5px] text-fg/25">72%</span>
              </div>
            </div>

            <div className="rounded-lg border border-fg/[0.06] bg-fg/[0.02] p-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[5.5px] uppercase tracking-[0.1em] text-fg/25">
                  Historial
                </span>
                <span className="font-mono text-[5.5px] text-fg/20">3 registros</span>
              </div>
              <div className="mt-1.5 space-y-1.5">
                {["Antirrábica", "Consulta general", "Desparasitación"].map((item, index) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: index === 0 ? accent : "rgba(255,255,255,0.12)" }}
                    />
                    <span className="flex-1 text-[6px] text-fg/40">{item}</span>
                    <span className="font-mono text-[5px] text-fg/20">
                      {index === 0 ? "aplicada" : "ok"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-fg/[0.06] bg-fg/[0.02] px-2 py-1.5">
              <div className="flex items-center gap-1.5">
                <BellDot accent={accent} />
                <span className="text-[6px] text-fg/40">Recordatorio activo</span>
              </div>
              <span className="font-mono text-[5px] text-fg/20">WhatsApp</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BellDot({ accent }: { accent: string }) {
  return (
    <span className="relative flex h-3 w-3 items-center justify-center rounded-full" style={{ backgroundColor: `${accent}12` }}>
      <span className="h-1 w-1 rounded-full" style={{ backgroundColor: accent }} />
    </span>
  );
}

function MesaPreview({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0">
      <BrowserBar label="mesa12.pe/menu" accent={accent} />
      <div className="relative h-[calc(100%-31px)] overflow-hidden bg-[linear-gradient(145deg,#0e1710,#09100c)] p-3.5">
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -right-10 h-40 w-40 rounded-full bg-[#bef264]/10 blur-3xl"
        />
        <div className="relative flex items-center justify-between">
          <span className="font-display text-[9.5px] font-semibold uppercase tracking-[0.04em] text-fg/80">
            Mesa <span style={{ color: accent }}>12</span>
          </span>
          <div className="flex items-center gap-1.5">
            <span className="rounded-full border border-fg/[0.07] px-2 py-1 font-mono text-[5.5px] text-fg/25">
              mesa 12
            </span>
            <span className="grid h-5 w-5 place-items-center rounded-md border border-fg/[0.07] bg-fg/[0.02]">
              <QrCode className="h-2.5 w-2.5 text-fg/35" aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="relative mt-3 grid grid-cols-[1.25fr_0.75fr] gap-2.5">
          <div>
            <p className="font-mono text-[5.5px] uppercase tracking-[0.16em]" style={{ color: `${accent}bb` }}>
              cocina de autor
            </p>
            <h4 className="mt-1 font-display text-[20px] font-medium leading-[1] tracking-[-0.045em] text-fg">
              Sabor sin
              <br />
              esperas.
            </h4>
            <p className="mt-1.5 max-w-[150px] text-[6px] leading-relaxed text-fg/30">
              Pide desde tu mesa, sigue tu pedido en vivo y disfruta sin fricción.
            </p>
            <div className="mt-2.5 flex items-center gap-1.5">
              <span
                className="rounded-full px-2 py-1 text-[5.5px] font-semibold text-[#04110a]"
                style={{ backgroundColor: accent }}
              >
                Pedir ahora
              </span>
              <span className="font-mono text-[5.5px] text-fg/25">sin comisiones</span>
            </div>

            <div className="mt-3 space-y-1.5">
              {[
                { name: "Pulpo al carbón", price: "S/ 42" },
                { name: "Bowl amazónico", price: "S/ 32" },
              ].map((dish) => (
                <div
                  key={dish.name}
                  className="flex items-center gap-2 rounded-md border border-fg/[0.055] bg-fg/[0.02] p-1.5"
                >
                  <span
                    className="h-5 w-5 rounded-sm"
                    style={{ background: `linear-gradient(135deg, ${accent}35, rgba(51,185,248,0.08))` }}
                  />
                  <span className="text-[6px] text-fg/45">{dish.name}</span>
                  <span className="ml-auto font-mono text-[5.5px] text-fg/30">{dish.price}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="rounded-lg border border-fg/[0.07] bg-fg/[0.025] p-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[5.5px] uppercase tracking-[0.1em] text-fg/25">
                  pedido #128
                </span>
                <span className="font-mono text-[5.5px]" style={{ color: accent }}>
                  en cocina
                </span>
              </div>
              <div className="mt-2 flex items-center gap-1">
                {[0, 1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className="h-1 flex-1 rounded-full"
                    style={{
                      backgroundColor: step < 3 ? accent : "rgba(255,255,255,0.07)",
                      opacity: step < 3 ? 1 - step * 0.2 : 1,
                    }}
                  />
                ))}
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="grid h-4 w-4 place-items-center rounded-full" style={{ backgroundColor: `${accent}15` }}>
                  <Check className="h-2 w-2" style={{ color: accent }} strokeWidth={3} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[6px] text-fg/45">Mesa 12 · 2 ítems</p>
                  <p className="font-mono text-[5.5px] text-fg/25">08 min aprox.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-center rounded-lg border border-fg/[0.07] bg-fg/[0.02] p-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[5.5px] uppercase tracking-[0.1em] text-fg/25">
                  ticket
                </span>
                <TrendingUp className="h-2.5 w-2.5" style={{ color: accent }} aria-hidden="true" />
              </div>
              <p className="mt-1 font-display text-[17.5px] font-medium tracking-[-0.04em] text-fg/80">
                S/ 74
                <span className="text-[9.5px] text-fg/25">.00</span>
              </p>
              <div className="mt-1.5 flex items-end gap-0.5">
                {[40, 62, 48, 78, 60, 88].map((height, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-t-[1px]"
                    style={{
                      height: `${(height / 100) * 20}px`,
                      backgroundColor: index === 5 ? accent : "rgba(255,255,255,0.08)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectPhone({ project }: { project: Project }) {
  const content =
    project.id === "nova" ? (
      <>
        <p className="font-mono text-[5px] uppercase tracking-[0.12em] text-fg/25">reserva</p>
        <div
          className="mx-auto mt-1.5 grid h-7 w-7 place-items-center rounded-full"
          style={{ backgroundColor: `${project.accent}15`, color: project.accent }}
        >
          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
        </div>
        <p className="mt-1 text-center font-mono text-[5.5px] font-semibold text-fg/70">confirmada</p>
        <div className="mt-2 rounded-md border border-fg/[0.07] bg-fg/[0.025] p-1.5">
          <p className="text-[5px] text-fg/35">Vie 13 · 10:30</p>
          <p className="mt-0.5 text-[5.5px] text-fg/60">Balayage</p>
          <p className="text-[4.5px] text-fg/25">con María C.</p>
        </div>
      </>
    ) : project.id === "vetia" ? (
      <>
        <p className="font-mono text-[5px] uppercase tracking-[0.12em] text-fg/25">ficha</p>
        <p className="mt-1 text-center font-display text-[10.5px] font-medium text-fg/70">Luna</p>
        <p className="text-center text-[4px] text-fg/25">Golden · 24 kg</p>
        <div className="mt-1.5 rounded-md border border-fg/[0.07] bg-fg/[0.025] p-1.5">
          <p className="text-[4.5px] text-fg/30">Próxima vacuna</p>
          <p className="mt-0.5 text-[5.5px] text-fg/65">18 dic · 10:30</p>
          <div className="mt-1 h-0.5 overflow-hidden rounded-full bg-fg/[0.06]">
            <div className="h-full w-3/4 rounded-full" style={{ backgroundColor: project.accent }} />
          </div>
        </div>
      </>
    ) : (
      <>
        <p className="font-mono text-[5px] uppercase tracking-[0.12em] text-fg/25">pedido 128</p>
        <div className="mt-1.5 flex items-center justify-center gap-1">
          {[0, 1, 2].map((step) => (
            <span
              key={step}
              className="h-1 w-1 rounded-full"
              style={{
                backgroundColor: step < 2 ? project.accent : "rgba(255,255,255,0.1)",
              }}
            />
          ))}
        </div>
        <p className="mt-2 text-center font-mono text-[5.5px] font-semibold text-fg/70">en cocina</p>
        <div className="mt-2 rounded-md border border-fg/[0.07] bg-fg/[0.025] p-1.5">
          <p className="text-[4.5px] text-fg/30">Mesa 12</p>
          <p className="mt-0.5 text-[5.5px] text-fg/60">2 productos</p>
          <p className="mt-0.5 font-mono text-[5px]" style={{ color: project.accent }}>
            S/ 74.00
          </p>
        </div>
      </>
    );

  return (
    <div className="absolute bottom-8 right-3 z-20 w-[74px] translate-y-8 rotate-[4deg] opacity-100 transition-all duration-500 ease-smooth group-hover:translate-y-0 group-hover:rotate-0 group-hover:opacity-100 sm:translate-y-10 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
      <div className="relative rounded-[13px] border border-fg/[0.16] bg-[#07100b] p-1 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.9)]">
        <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-fg/15" />
        <div className="h-[116px] overflow-hidden rounded-[9px] border border-fg/[0.06] bg-[linear-gradient(160deg,#0d1712,#09100c)] p-1.5">
          {content}
        </div>
      </div>
      <div
        className="absolute -inset-2 -z-10 rounded-[20px] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ backgroundColor: `${project.accent}18` }}
      />
    </div>
  );
}
