"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  GraduationCap,
  PawPrint,
  Plus,
  QrCode,
  Scissors,
  Search,
  Sparkles,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { solutions, type Solution } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Solutions() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const solution = solutions[active];
  const Icon = solution.icon;

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = solutions.length - 1;
    let next = index;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActive(next);
    requestAnimationFrame(() => tabRefs.current[next]?.focus());
  }

  return (
    <section id="soluciones" className="section border-t border-fg/[0.05]">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="04 — Soluciones"
            title={
              <>
                Tu rubro tiene un problema.{" "}
                <span className="text-gradient-soft">Nosotros, una solución.</span>
              </>
            }
            description="No vendemos plantillas. Entendemos cómo trabajas y diseñamos el flujo exacto que necesita tu negocio para dejar de improvisar."
            className="max-w-[730px]"
          />
          <Reveal delay={0.1} className="hidden shrink-0 md:block">
            <div className="flex items-center gap-2 rounded-full border border-fg/[0.08] bg-fg/[0.02] px-3.5 py-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg/35">
                05 industrias · soluciones a medida
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.37fr_0.63fr] lg:gap-5">
          <Reveal className="min-w-0">
            <div
              role="tablist"
              aria-label="Soluciones por rubro"
              className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0"
            >
              {solutions.map((item, index) => {
                const isActive = index === active;
                const ItemIcon = item.icon;
                return (
                  <button
                    key={item.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    role="tab"
                    id={`solution-tab-${item.id}`}
                    aria-selected={isActive}
                    aria-controls="solution-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={cn(
                      "group relative shrink-0 overflow-hidden rounded-xl border p-3 text-left transition-colors duration-300 lg:w-full lg:rounded-2xl lg:p-4",
                      isActive
                        ? "border-mint/25 text-fg"
                        : "border-fg/[0.07] bg-fg/[0.018] text-fg/55 hover:border-fg/[0.14] hover:bg-fg/[0.035]",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="solution-active-tab"
                        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(44,229,120,0.09),rgb(var(--surface-rgb)/0.3)_55%,rgba(51,185,248,0.035))]"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    ) : null}
                    <span className="relative z-10 flex items-center gap-2.5 lg:items-start lg:gap-3">
                      <span
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-all duration-300 lg:h-9 lg:w-9 lg:rounded-[10px]",
                          isActive
                            ? "border-mint/25 bg-mint/[0.08] text-mint"
                            : "border-fg/[0.07] bg-fg/[0.025] text-fg/35 group-hover:text-fg/60",
                        )}
                      >
                        <ItemIcon className="h-3.5 w-3.5 lg:h-4 lg:w-4" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 lg:pt-0.5">
                        <span className="flex items-center gap-2">
                          <span className="whitespace-nowrap text-[14px] font-medium lg:whitespace-normal lg:text-[16px]">
                            {item.label}
                          </span>
                          <span className="hidden font-mono text-[9.5px] text-fg/20 lg:inline">
                            0{index + 1}
                          </span>
                        </span>
                        <span className="mt-0.5 hidden text-[13.5px] leading-relaxed text-fg/35 lg:block">
                          {item.short}
                        </span>
                      </span>
                      <ArrowRight
                        className={cn(
                          "ml-auto hidden h-3.5 w-3.5 shrink-0 transition-all duration-300 lg:block",
                          isActive
                            ? "translate-x-0 text-mint"
                            : "-translate-x-1 text-fg/15 group-hover:translate-x-0 group-hover:text-fg/40",
                        )}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 hidden items-center gap-2.5 rounded-xl border border-dashed border-fg/[0.08] px-3.5 py-3 lg:flex">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-mint/60" aria-hidden="true" />
              <p className="text-[14px] leading-relaxed text-fg/35">
                ¿Tu rubro no está en la lista?{" "}
                <a href="#contacto" className="text-fg/60 underline decoration-fg/20 underline-offset-2 transition-colors hover:text-mint">
                  También construimos a medida.
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <div className="surface-dark relative h-full min-h-[500px] overflow-hidden rounded-[26px] border border-fg/[0.09] bg-[#0b120f] p-3.5 sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-70 transition-all duration-700"
                style={{
                  background: `radial-gradient(ellipse at 85% 0%, ${solution.accent}1c, transparent 52%)`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_62%)]"
              />

              <div className="relative z-10 flex items-center justify-between gap-3 border-b border-fg/[0.07] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="grid h-8 w-8 place-items-center rounded-[10px] border"
                    style={{
                      color: solution.accent,
                      borderColor: `${solution.accent}30`,
                      backgroundColor: `${solution.accent}0f`,
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-fg/25">
                      Vista previa interactiva
                    </p>
                    <p className="mt-0.5 text-[13.5px] font-medium text-fg/75">{solution.label}</p>
                  </div>
                </div>
                <span className="hidden items-center gap-1.5 rounded-full border border-fg/[0.07] bg-fg/[0.025] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.13em] text-fg/30 sm:flex">
                  <span className="h-1 w-1 rounded-full" style={{ backgroundColor: solution.accent }} />
                  demo en vivo
                </span>
              </div>

              <div
                id="solution-panel"
                role="tabpanel"
                aria-labelledby={`solution-tab-${solution.id}`}
                className="relative z-10"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={solution.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="pt-4"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                      <div>
                        <h3 className="font-display text-[21px] font-medium leading-tight tracking-[-0.03em] text-fg sm:text-[23px]">
                          {solution.short}
                        </h3>
                        <p className="mt-1.5 max-w-[530px] text-[14px] leading-relaxed text-fg/40 sm:text-[15px]">
                          {solution.description}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg/20">
                        /{solution.id}
                      </span>
                    </div>

                    <div className="mt-4">{renderPreview(solution)}</div>

                    <div className="mt-3 grid grid-cols-1 gap-x-5 gap-y-1.5 sm:grid-cols-2">
                      {solution.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <span
                            className="grid h-4 w-4 shrink-0 place-items-center rounded-full border"
                            style={{
                              borderColor: `${solution.accent}35`,
                              backgroundColor: `${solution.accent}0f`,
                              color: solution.accent,
                            }}
                          >
                            <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                          </span>
                          <span className="text-[14px] text-fg/45">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PreviewFrame({
  children,
  accent,
  label,
}: {
  children: React.ReactNode;
  accent: string;
  label: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-fg/[0.08] bg-[#0a120e] shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between border-b border-fg/[0.06] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-fg/[0.12]" />
          <span className="h-1.5 w-1.5 rounded-full bg-fg/[0.08]" />
          <span className="h-1.5 w-1.5 rounded-full bg-fg/[0.06]" />
        </div>
        <span className="font-mono text-[7px] uppercase tracking-[0.15em] text-fg/25">
          {label}
        </span>
        <span className="h-1 w-1 rounded-full" style={{ backgroundColor: accent }} />
      </div>
      {children}
    </div>
  );
}

function renderPreview(solution: Solution) {
  switch (solution.id) {
    case "salones":
      return <SalonPreview accent={solution.accent} />;
    case "veterinarias":
      return <VetPreview accent={solution.accent} />;
    case "tiendas":
      return <StorePreview accent={solution.accent} />;
    case "restaurantes":
      return <RestaurantPreview accent={solution.accent} />;
    case "educativas":
      return <EducationPreview accent={solution.accent} />;
    default:
      return null;
  }
}

function SalonPreview({ accent }: { accent: string }) {
  return (
    <PreviewFrame accent={accent} label="nova-booking.app">
      <div className="grid sm:grid-cols-[0.82fr_1.18fr]">
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-fg/[0.06] bg-[linear-gradient(160deg,rgba(44,229,120,0.12),rgba(9,17,13,0.5))] p-4 sm:flex">
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-fg/[0.06]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-4 top-4 h-28 w-28 rounded-full border border-dashed border-fg/[0.05]"
          />
          <div className="relative">
            <p className="font-display text-[12.5px] font-semibold tracking-[-0.04em] text-fg/85">
              NOVA<span style={{ color: accent }}>.</span>
            </p>
            <h4 className="mt-8 font-display text-[24px] font-medium leading-[1.02] tracking-[-0.045em] text-fg">
              Tu belleza,
              <br />
              a tu ritmo.
            </h4>
            <p className="mt-2.5 text-[10px] leading-relaxed text-fg/35">
              Reserva online, elige a tu profesional y olvídate de las llamadas.
            </p>
          </div>
          <div className="relative mt-6 flex items-center gap-2">
            <div className="flex -space-x-1.5">
              {["MC", "SR", "AL"].map((initials, index) => (
                <span
                  key={initials}
                  className={cn(
                    "grid h-5 w-5 place-items-center rounded-full border border-[#0b130f] font-mono text-[5.5px]",
                    index === 0
                      ? "bg-mint/25 text-mint"
                      : index === 1
                        ? "bg-cyan/20 text-cyan"
                        : "bg-fg/10 text-fg/45",
                  )}
                >
                  {initials}
                </span>
              ))}
            </div>
            <span className="font-mono text-[7px] text-fg/25">+2.4k clientas felices</span>
          </div>
        </div>

        <div className="p-3.5 sm:p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11.5px] font-semibold text-fg/80">Reserva tu cita</p>
              <p className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-fg/25">
                paso 2 de 3
              </p>
            </div>
            <span className="rounded-full border border-fg/[0.08] px-2 py-1 font-mono text-[6.5px] text-fg/30">
              NOVA
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-lg border border-fg/[0.07] bg-fg/[0.025] p-2.5">
            <div>
              <p className="text-[10px] font-medium text-fg/75">Balayage + corte</p>
              <p className="mt-0.5 text-[7px] text-fg/30">90 min · Sofía R.</p>
            </div>
            <span className="font-mono text-[9.5px] text-fg/65">S/ 120</span>
          </div>

          <p className="mt-3 font-mono text-[6.5px] uppercase tracking-[0.14em] text-fg/25">
            Profesional
          </p>
          <div className="mt-1.5 flex items-center gap-1.5">
            {["SR", "MC", "AL"].map((initials, index) => (
              <span
                key={initials}
                className={cn(
                  "grid h-6 w-6 place-items-center rounded-full border font-mono text-[6.5px]",
                  index === 1 ? "text-[#04110a]" : "border-fg/[0.08] bg-fg/[0.04] text-fg/45",
                )}
                style={index === 1 ? { backgroundColor: accent, borderColor: accent } : undefined}
              >
                {initials}
              </span>
            ))}
            <span className="ml-1 text-[7px] text-fg/25">María C.</span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-fg/25">Fecha</p>
            <div className="flex gap-1">
              {["Hoy 12", "Vie 13", "Sáb 14"].map((date, index) => (
                <span
                  key={date}
                  className={cn(
                    "rounded-md border px-1.5 py-1 font-mono text-[6.5px]",
                    index === 1
                      ? "text-[#04110a]"
                      : "border-fg/[0.06] bg-fg/[0.02] text-fg/30",
                  )}
                  style={index === 1 ? { backgroundColor: accent, borderColor: accent } : undefined}
                >
                  {date}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-fg/25">Horario</p>
            <div className="flex gap-1">
              {["09:00", "10:30", "12:00"].map((time, index) => (
                <span
                  key={time}
                  className={cn(
                    "rounded-md border px-1.5 py-1 font-mono text-[6.5px]",
                    index === 0
                      ? "border-fg/[0.06] bg-fg/[0.02] text-fg/30"
                      : index === 1
                        ? "border-fg/[0.12] bg-fg/[0.06] text-fg/80"
                        : "border-fg/[0.06] bg-fg/[0.02] text-fg/25",
                  )}
                >
                  {time}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="mt-3 w-full rounded-lg py-1.5 text-[8.5px] font-bold text-[#04110a]"
            style={{ background: `linear-gradient(90deg, ${accent}, #33b9f8)` }}
          >
            Confirmar reserva
          </button>
        </div>
      </div>
    </PreviewFrame>
  );
}

function VetPreview({ accent }: { accent: string }) {
  const history = [
    { title: "Antirrábica", detail: "Aplicada · 12 nov 2026", status: "Aplicada", active: false },
    { title: "Triple felina", detail: "Próxima · 18 dic 2026", status: "Próxima", active: true },
    { title: "Consulta general", detail: "Control · 12 oct 2026", status: "Completada", active: false },
  ];

  return (
    <PreviewFrame accent={accent} label="vetia.app / pacientes">
      <div className="p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="grid h-10 w-10 place-items-center rounded-xl border"
              style={{
                color: accent,
                borderColor: `${accent}2a`,
                backgroundColor: `${accent}0f`,
              }}
            >
              <PawPrint className="h-4.5 w-4.5" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <p className="flex items-center gap-2 text-[12.5px] font-semibold text-fg/85">
                Luna
                <span className="rounded-full border border-fg/[0.08] px-1.5 py-0.5 font-mono text-[6px] text-fg/30">
                  Paciente
                </span>
              </p>
              <p className="mt-0.5 text-[8.5px] text-fg/35">Golden Retriever · 3 años · 24 kg</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-[6px] uppercase tracking-[0.12em] text-fg/25">dueña</p>
            <p className="mt-0.5 text-[8.5px] text-fg/55">Camila R.</p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[
            { label: "Peso", value: "24 kg" },
            { label: "Vacunas", value: "Al día" },
            { label: "Última visita", value: "12 oct" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg border border-fg/[0.06] bg-fg/[0.02] p-2">
              <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-fg/25">
                {stat.label}
              </p>
              <p className="mt-0.5 text-[9.5px] font-medium text-fg/70">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <p className="text-[10px] font-medium text-fg/65">Historial reciente</p>
          <span className="font-mono text-[6.5px] text-fg/25">ver todo ↗</span>
        </div>

        <div className="mt-1.5 divide-y divide-fg/[0.05] rounded-lg border border-fg/[0.06] bg-fg/[0.015] px-2.5">
          {history.map((item) => (
            <div key={item.title} className="flex items-center justify-between gap-2 py-2">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    item.active ? "" : "bg-fg/15",
                  )}
                  style={item.active ? { backgroundColor: accent } : undefined}
                />
                <div>
                  <p className="text-[8.5px] font-medium text-fg/65">{item.title}</p>
                  <p className="mt-0.5 font-mono text-[6px] text-fg/25">{item.detail}</p>
                </div>
              </div>
              <span
                className="rounded-full border px-1.5 py-0.5 font-mono text-[6px]"
                style={{
                  color: item.active ? accent : "rgba(255,255,255,0.3)",
                  borderColor: item.active ? `${accent}30` : "rgba(255,255,255,0.07)",
                  backgroundColor: item.active ? `${accent}0d` : "transparent",
                }}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>

        <div
          className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border p-2.5"
          style={{ borderColor: `${accent}22`, backgroundColor: `${accent}0a` }}
        >
          <div className="flex items-center gap-2">
            <CalendarCheck className="h-3.5 w-3.5" style={{ color: accent }} aria-hidden="true" />
            <div>
              <p className="text-[8.5px] font-medium text-fg/70">Próximo control</p>
              <p className="mt-0.5 font-mono text-[6.5px] text-fg/35">18 dic · 10:30 a. m.</p>
            </div>
          </div>
          <button
            type="button"
            className="rounded-md px-2 py-1 text-[7px] font-semibold"
            style={{ backgroundColor: `${accent}1a`, color: accent }}
          >
            Confirmar
          </button>
        </div>
      </div>
    </PreviewFrame>
  );
}

function StorePreview({ accent }: { accent: string }) {
  const rows = [
    { product: "Aceite de coco", stock: "24 unid.", price: "S/ 32.00", low: false },
    { product: "Sérum facial", stock: "4 unid.", price: "S/ 89.00", low: true },
    { product: "Crema hidratante", stock: "18 unid.", price: "S/ 64.00", low: false },
  ];

  return (
    <PreviewFrame accent={accent} label="webcity-commerce / inventario">
      <div className="p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[12px] font-semibold text-fg/80">Inventario</p>
            <p className="mt-0.5 font-mono text-[6.5px] uppercase tracking-[0.1em] text-fg/25">
              actualizado hace 2 min
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="flex items-center gap-1 rounded-md border border-fg/[0.07] bg-fg/[0.025] px-2 py-1.5">
              <Search className="h-2.5 w-2.5 text-fg/25" aria-hidden="true" />
              <span className="font-mono text-[6px] text-fg/20">Buscar producto</span>
            </span>
            <span
              className="grid h-6 w-6 place-items-center rounded-md"
              style={{ backgroundColor: accent, color: "#04110a" }}
            >
              <Plus className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[
            { label: "Ventas del mes", value: "S/ 8,420", note: "+18.4%" },
            { label: "Productos", value: "128", note: "activos" },
            { label: "Stock bajo", value: "03", note: "revisar" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                "rounded-lg border p-2",
                index === 2 ? "" : "border-fg/[0.06] bg-fg/[0.02]",
              )}
              style={
                index === 2
                  ? { borderColor: `${accent}28`, backgroundColor: `${accent}0b` }
                  : undefined
              }
            >
              <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-fg/25">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-[15px] font-medium tracking-[-0.04em] text-fg/85">
                {stat.value}
              </p>
              <p
                className="mt-0.5 font-mono text-[6px]"
                style={{ color: index === 2 ? accent : "rgba(255,255,255,0.25)" }}
              >
                {stat.note}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3 overflow-hidden rounded-lg border border-fg/[0.06]">
          <div className="grid grid-cols-[1.5fr_0.8fr_0.8fr_0.8fr] gap-2 border-b border-fg/[0.05] bg-fg/[0.02] px-2.5 py-1.5">
            {["Producto", "Stock", "Precio", "Estado"].map((heading) => (
              <span key={heading} className="font-mono text-[6px] uppercase tracking-[0.08em] text-fg/25">
                {heading}
              </span>
            ))}
          </div>
          {rows.map((row) => (
            <div
              key={row.product}
              className="grid grid-cols-[1.5fr_0.8fr_0.8fr_0.8fr] items-center gap-2 border-b border-fg/[0.04] px-2.5 py-2 last:border-0"
            >
              <div className="flex items-center gap-1.5">
                <span className="h-4 w-4 rounded-sm border border-fg/[0.06] bg-gradient-to-br from-fg/[0.1] to-fg/[0.02]" />
                <span className="text-[8px] text-fg/60">{row.product}</span>
              </div>
              <span className="font-mono text-[6.5px] text-fg/30">{row.stock}</span>
              <span className="font-mono text-[6.5px] text-fg/45">{row.price}</span>
              <span
                className="w-fit rounded-full px-1.5 py-0.5 font-mono text-[6px]"
                style={
                  row.low
                    ? { color: accent, backgroundColor: `${accent}12` }
                    : { color: "rgba(255,255,255,0.3)", backgroundColor: "rgba(255,255,255,0.04)" }
                }
              >
                {row.low ? "Stock bajo" : "Disponible"}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-end gap-1">
          {[34, 52, 40, 65, 48, 78, 60, 90, 72, 100, 84, 94].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-t-[2px]"
              style={{
                height: `${(height / 100) * 28}px`,
                backgroundColor: index === 9 ? accent : "rgba(255,255,255,0.07)",
              }}
            />
          ))}
          <span className="ml-2 font-mono text-[6px] uppercase tracking-[0.1em] text-fg/20">
            ventas / 30d
          </span>
        </div>
      </div>
    </PreviewFrame>
  );
}

function RestaurantPreview({ accent }: { accent: string }) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-[1.12fr_0.88fr]">
      <PreviewFrame accent={accent} label="mesa12.menu / mesa 12">
        <div className="p-3.5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-[12.5px] font-semibold tracking-[0.02em] text-fg/85">
                BRASA <span style={{ color: accent }}>&</span> CARBÓN
              </p>
              <p className="mt-0.5 font-mono text-[6px] uppercase tracking-[0.12em] text-fg/25">
                mesa 12 · menú digital
              </p>
            </div>
            <span className="grid h-6 w-6 place-items-center rounded-md border border-fg/[0.08] bg-fg/[0.03]">
              <QrCode className="h-3 w-3 text-fg/35" aria-hidden="true" />
            </span>
          </div>

          <div className="mt-2.5 flex gap-1">
            {["Entradas", "Principales", "Bebidas"].map((tag, index) => (
              <span
                key={tag}
                className={cn(
                  "rounded-full px-2 py-1 font-mono text-[6px] uppercase tracking-[0.08em]",
                  index === 1
                    ? "text-[#04110a]"
                    : "border border-fg/[0.06] bg-fg/[0.02] text-fg/25",
                )}
                style={index === 1 ? { backgroundColor: accent } : undefined}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-2.5 space-y-1.5">
            {[
              { name: "Pulpo al carbón", detail: "Puré de camote · salsa de ají", price: "S/ 42" },
              { name: "Bowl amazónico", detail: "Quinoa · plátano · hierbas", price: "S/ 32" },
            ].map((dish) => (
              <div
                key={dish.name}
                className="flex items-center gap-2.5 rounded-lg border border-fg/[0.06] bg-fg/[0.02] p-2"
              >
                <span
                  className="h-7 w-7 shrink-0 rounded-md border border-fg/[0.06]"
                  style={{
                    background: `linear-gradient(135deg, ${accent}40, rgba(51,185,248,0.1))`,
                  }}
                />
                <div className="min-w-0">
                  <p className="text-[8.5px] font-medium text-fg/70">{dish.name}</p>
                  <p className="mt-0.5 truncate text-[6px] text-fg/25">{dish.detail}</p>
                </div>
                <span className="ml-auto font-mono text-[7px] text-fg/55">{dish.price}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg py-1.5 text-[8px] font-bold text-[#04110a]"
            style={{ background: `linear-gradient(90deg, ${accent}, #33b9f8)` }}
          >
            Enviar pedido · S/ 74.00
          </button>
        </div>
      </PreviewFrame>

      <div className="flex flex-col gap-2.5">
        <div className="flex-1 rounded-xl border border-fg/[0.07] bg-fg/[0.02] p-3">
          <div className="flex items-center justify-between">
            <p className="text-[9.5px] font-medium text-fg/65">Pedido #128</p>
            <span
              className="rounded-full px-1.5 py-0.5 font-mono text-[6px]"
              style={{ color: accent, backgroundColor: `${accent}12` }}
            >
              en cocina
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {["Recibido", "En cocina", "Listo para servir"].map((stage, index) => (
              <div key={stage} className="flex items-center gap-2">
                <span
                  className="grid h-3 w-3 place-items-center rounded-full border"
                  style={{
                    borderColor: index <= 1 ? `${accent}50` : "rgba(255,255,255,0.08)",
                    backgroundColor: index <= 1 ? `${accent}18` : "transparent",
                  }}
                >
                  {index === 0 ? (
                    <Check className="h-1.5 w-1.5" style={{ color: accent }} strokeWidth={3} aria-hidden="true" />
                  ) : index === 1 ? (
                    <span className="h-1 w-1 rounded-full" style={{ backgroundColor: accent }} />
                  ) : null}
                </span>
                <span
                  className="text-[7px]"
                  style={{ color: index <= 1 ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.2)" }}
                >
                  {stage}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-fg/[0.05]">
            <div className="h-full w-[62%] rounded-full" style={{ backgroundColor: accent }} />
          </div>
          <p className="mt-1.5 font-mono text-[6px] text-fg/20">tiempo estimado · 08 min</p>
        </div>

        <div className="rounded-xl border border-fg/[0.07] bg-fg/[0.02] p-3">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-md border border-fg/[0.07] bg-fg/[0.03]">
              <QrCode className="h-3.5 w-3.5 text-fg/35" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[8px] font-medium text-fg/55">Menú QR</p>
              <p className="mt-0.5 font-mono text-[6px] text-fg/25">escanea y ordena</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EducationPreview({ accent }: { accent: string }) {
  const students = [
    { name: "Ana Torres", code: "2026-0142", grade: "18", status: "Matriculada" },
    { name: "Diego Ríos", code: "2026-0188", grade: "16", status: "Matriculado" },
    { name: "Valeria Soto", code: "2026-0201", grade: "17", status: "Pendiente" },
  ];

  return (
    <PreviewFrame accent={accent} label="campus.webcity / 2026-II">
      <div className="p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="grid h-8 w-8 place-items-center rounded-lg border"
              style={{
                color: accent,
                borderColor: `${accent}2a`,
                backgroundColor: `${accent}0d`,
              }}
            >
              <GraduationCap className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11.5px] font-semibold text-fg/80">Panel académico</p>
              <p className="mt-0.5 font-mono text-[6px] uppercase tracking-[0.1em] text-fg/25">
                periodo 2026 — II
              </p>
            </div>
          </div>
          <span className="rounded-md border border-fg/[0.07] bg-fg/[0.02] px-2 py-1 font-mono text-[6px] text-fg/25">
            ADMIN
          </span>
        </div>

        <div className="mt-3 grid grid-cols-[1.35fr_1fr] gap-2">
          <div className="rounded-lg border border-fg/[0.06] bg-fg/[0.02] p-2.5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-fg/25">
                Matriculados
              </p>
              <p className="font-mono text-[6.5px]" style={{ color: accent }}>
                82.4%
              </p>
            </div>
            <p className="mt-1 font-display text-[17.5px] font-medium leading-none tracking-[-0.045em] text-fg/85">
              412 <span className="text-[9.5px] font-normal text-fg/25">/ 500</span>
            </p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-fg/[0.06]">
              <div className="h-full w-[82%] rounded-full" style={{ backgroundColor: accent }} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Cursos", value: "18" },
              { label: "Docentes", value: "24" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-center rounded-lg border border-fg/[0.06] bg-fg/[0.02] p-2"
              >
                <p className="font-mono text-[6px] uppercase tracking-[0.08em] text-fg/25">
                  {stat.label}
                </p>
                <p className="mt-1 font-display text-[15px] text-fg/80">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2.5 overflow-hidden rounded-lg border border-fg/[0.06]">
          <div className="grid grid-cols-[1.4fr_0.8fr_0.4fr] gap-2 border-b border-fg/[0.05] bg-fg/[0.02] px-2.5 py-1.5">
            {["Estudiante", "Código", "Nota"].map((heading) => (
              <span key={heading} className="font-mono text-[6px] uppercase tracking-[0.08em] text-fg/25">
                {heading}
              </span>
            ))}
          </div>
          {students.map((student) => (
            <div
              key={student.code}
              className="grid grid-cols-[1.4fr_0.8fr_0.4fr] items-center gap-2 border-b border-fg/[0.04] px-2.5 py-2 last:border-0"
            >
              <div className="flex items-center gap-1.5">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-fg/[0.05] font-mono text-[5px] text-fg/40">
                  {student.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span className="text-[8px] text-fg/55">{student.name}</span>
              </div>
              <span className="font-mono text-[6.5px] text-fg/25">{student.code}</span>
              <span className="font-mono text-[8px]" style={{ color: accent }}>
                {student.grade}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-fg/[0.06] bg-fg/[0.02] px-2.5 py-2">
          <div className="flex items-center gap-2">
            <span
              className="grid h-5 w-5 place-items-center rounded-full"
              style={{ backgroundColor: `${accent}14`, color: accent }}
            >
              <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
            </span>
            <p className="text-[7px] text-fg/45">Nueva matrícula registrada</p>
          </div>
          <span className="font-mono text-[6px] text-fg/20">hace 2 min</span>
        </div>
      </div>
    </PreviewFrame>
  );
}
