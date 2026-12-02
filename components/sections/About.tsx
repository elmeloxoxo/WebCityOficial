import { ArrowRight, Braces, Compass, Database, PenTool, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/utils";

const teamRoles = [
  { label: "Estrategia", icon: Compass, left: "18%", top: "35%", delay: "0s" },
  { label: "Diseño", icon: PenTool, left: "82%", top: "29%", delay: "1.1s" },
  { label: "Frontend", icon: Braces, left: "71%", top: "76%", delay: "0.6s" },
  { label: "Backend", icon: Database, left: "29%", top: "78%", delay: "1.7s" },
  { label: "Growth", icon: TrendingUp, left: "50%", top: "12%", delay: "0.3s" },
];

const aboutStats = [
  { value: "05", label: "Integrantes multidisciplinarios", note: "Una sola visión" },
  { value: "07", label: "Servicios de punta a punta", note: "De la idea al soporte" },
  { value: "05", label: "Rubros que entendemos", note: "Problemas reales" },
];

export function About() {
  return (
    <section id="nosotros" className="section">
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-20">
          <Reveal>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              02 — Nosotros
            </div>
            <h2 className="section-title mt-5 max-w-[600px] text-balance">
              Nacimos en el aula.{" "}
              <span className="text-gradient-soft">Construimos para el mundo real.</span>
            </h2>
            <p className="mt-6 max-w-[560px] text-pretty text-[17px] leading-relaxed text-muted sm:text-[18px]">
              WebCity es una startup tecnológica formada por cinco integrantes
              multidisciplinarios. Pasamos de la teoría a proyectos reales con estándares
              profesionales, con una convicción: la tecnología debe simplificar tu negocio,
              no complicarlo.
            </p>
            <p className="mt-4 max-w-[560px] text-pretty text-[16px] leading-relaxed text-fg/45">
              Trabajamos cerca de emprendedores, comercios y organizaciones que quieren
              digitalizar sus procesos sin perderse en tecnicismos. Escuchamos, diseñamos y
              construimos con las manos en el problema.
            </p>

            <blockquote className="relative mt-8 max-w-[560px] border-l border-mint/35 pl-5">
              <p className="text-pretty font-display text-[16.5px] font-medium leading-relaxed tracking-[-0.015em] text-fg/75 sm:text-[17.5px]">
                «Las grandes ideas no tienen límites, solo necesitan personas dispuestas a
                hacerlas realidad.»
              </p>
              <footer className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-fg/30">
                Manifiesto WebCity
              </footer>
            </blockquote>

            <div className="mt-8">
              <Magnetic>
                <a
                  href="#proyectos"
                  className="group inline-flex items-center gap-2 text-[14px] font-semibold text-fg/70 transition-colors hover:text-mint"
                >
                  Ver lo que estamos construyendo
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-fg/[0.1] bg-fg/[0.03] transition-all duration-300 group-hover:border-mint/30 group-hover:bg-mint/[0.06]">
                    <ArrowRight
                      className="h-3 w-3 text-mint transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="relative">
            <div className="surface-dark relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden rounded-[28px] border border-fg/[0.08] bg-[linear-gradient(160deg,rgba(17,24,21,0.9),rgba(9,13,11,0.96))] p-4 sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(44,229,120,0.09),transparent_65%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fg/[0.05]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[52%] w-[52%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-mint/[0.12]"
              />

              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-fg/[0.07] bg-[#0b120f]/70 px-2.5 py-1 backdrop-blur-md sm:left-5 sm:top-5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.17em] text-fg/35">
                  team.webcity
                </span>
              </div>
              <div className="absolute right-4 top-4 hidden rounded-full border border-fg/[0.07] bg-[#0b120f]/70 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-fg/25 backdrop-blur-md sm:block">
                del aula al mercado
              </div>

              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                {[
                  [50, 50, 18, 35],
                  [50, 50, 82, 29],
                  [50, 50, 71, 76],
                  [50, 50, 29, 78],
                  [50, 50, 50, 12],
                ].map(([x1, y1, x2, y2], index) => (
                  <line
                    key={index}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(255,255,255,0.11)"
                    strokeWidth="0.25"
                    strokeDasharray="1.2 2"
                  />
                ))}
                <circle cx="50" cy="50" r="17" stroke="rgba(44,229,120,0.12)" strokeWidth="0.25" />
              </svg>

              <div className="absolute left-1/2 top-1/2 z-10 grid h-[104px] w-[104px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-mint/20 bg-[#0a100d]/95 shadow-[0_0_80px_-18px_rgba(44,229,120,0.4)] backdrop-blur-xl sm:h-[124px] sm:w-[124px]">
                <div className="text-center">
                  <span className="block font-mono text-[7px] uppercase tracking-[0.2em] text-fg/30">
                    Equipo
                  </span>
                  <span className="mt-1 block font-display text-[36px] font-medium leading-none tracking-[-0.06em] text-gradient sm:text-[44px]">
                    05
                  </span>
                  <span className="mt-1 block font-mono text-[7px] uppercase tracking-[0.16em] text-fg/35">
                    integrantes
                  </span>
                </div>
              </div>

              {teamRoles.map((role) => {
                const Icon = role.icon;
                return (
                  <div
                    key={role.label}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: role.left, top: role.top }}
                  >
                    <div
                      className="flex items-center gap-1.5 rounded-full border border-fg/[0.1] bg-[#0c1310]/90 py-1.5 pl-2 pr-2.5 shadow-[0_12px_30px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors duration-300 hover:border-mint/30 sm:gap-2 sm:pl-2.5 sm:pr-3"
                      style={{ animationDelay: role.delay }}
                    >
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-fg/[0.045] sm:h-6 sm:w-6">
                        <Icon className="h-2.5 w-2.5 text-mint/80 sm:h-3 sm:w-3" aria-hidden="true" />
                      </span>
                      <span className="whitespace-nowrap text-[9.5px] font-medium text-fg/65 sm:text-[11px]">
                        {role.label}
                      </span>
                    </div>
                  </div>
                );
              })}

              <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-fg/[0.07] bg-[#0b120f]/75 px-3 py-1.5 backdrop-blur-md sm:bottom-5">
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-fg/30">
                  diseño
                </span>
                <span className="h-1 w-1 rounded-full bg-mint/40" />
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-fg/30">
                  código
                </span>
                <span className="h-1 w-1 rounded-full bg-cyan/40" />
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-fg/30">
                  soporte
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16 sm:mt-20">
          <div className="grid divide-y divide-fg/[0.07] border-y border-fg/[0.07] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {aboutStats.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(
                  "flex items-center gap-5 py-6 sm:px-7 sm:py-8",
                  index === 0 && "sm:pl-0",
                  index === aboutStats.length - 1 && "sm:pr-0",
                )}
              >
                <span className="font-display text-[38px] font-medium leading-none tracking-[-0.055em] text-gradient sm:text-[44px]">
                  {stat.value}
                </span>
                <span>
                  <span className="block text-[14px] font-medium text-fg/75">{stat.label}</span>
                  <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.15em] text-fg/25">
                    {stat.note}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
