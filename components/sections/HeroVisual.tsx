"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Check, TrendingUp } from "lucide-react";
import { useRef, type MouseEvent } from "react";

const chartLine =
  "M 0 96 C 22 92, 40 72, 62 78 C 84 84, 102 94, 124 68 C 146 42, 164 64, 184 70 C 204 76, 218 44, 240 46 C 262 48, 276 36, 298 30 C 316 25, 332 34, 358 14";
const chartArea = `${chartLine} L 358 130 L 0 130 Z`;

const chartData = [42, 55, 38, 72, 58, 88, 66, 95, 78, 110, 96, 125];

export function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 20, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 20, mass: 0.5 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2.8, -2.8]);
  const leftFloatX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const leftFloatY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rightFloatX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const rightFloatY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);

  function handlePointerMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function resetPointer() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const floatTransition = (duration: number, delay: number) =>
    reduceMotion
      ? undefined
      : {
          y: [0, -7, 0],
          transition: { duration, delay, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" as const },
        };

  return (
    <div
      className="relative mx-auto w-full max-w-[580px] select-none"
      style={{ perspective: 1200 }}
    >
      <div
        ref={ref}
        onMouseMove={handlePointerMove}
        onMouseLeave={resetPointer}
        className="relative h-[420px] w-full sm:h-[540px] lg:h-[600px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(44,229,120,0.13),rgba(51,185,248,0.04)_45%,transparent_70%)] blur-2xl sm:h-[440px] sm:w-[440px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fg/[0.05] sm:h-[470px] sm:w-[470px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-fg/[0.05] sm:h-[400px] sm:w-[400px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-mint/[0.055] sm:h-[560px] sm:w-[560px]"
        />

        <div className="absolute left-[8%] top-[10%] hidden flex-col gap-1 sm:flex" aria-hidden="true">
          <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-fg/20">
            live system
          </span>
          <span className="h-px w-14 bg-gradient-to-r from-mint/30 to-transparent" />
        </div>

        <motion.div
          style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="surface-dark absolute inset-0"
        >
          <div className="absolute left-1/2 top-1/2 z-10 w-[92%] max-w-[430px] -translate-x-1/2 -translate-y-1/2 sm:w-[84%]">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-mint/10 via-transparent to-cyan/10 opacity-70 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[22px] border border-fg/[0.12] bg-[#0a110e]/95 shadow-[0_40px_100px_-35px_rgba(0,0,0,1),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:rounded-[24px]">
                <div className="flex items-center justify-between border-b border-fg/[0.07] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-fg/15" />
                    <span className="h-1.5 w-1.5 rounded-full bg-fg/10" />
                    <span className="h-1.5 w-1.5 rounded-full bg-fg/[0.07]" />
                  </div>
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-fg/30">
                    webcity / operations
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-mint/20 bg-mint/[0.06] px-2 py-1 font-mono text-[7px] uppercase tracking-[0.14em] text-mint">
                    <span className="relative flex h-1 w-1">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
                      <span className="relative inline-flex h-1 w-1 rounded-full bg-mint" />
                    </span>
                    En vivo
                  </span>
                </div>

                <div className="p-4 sm:p-[18px]">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-fg/30">
                        Vista de operación
                      </p>
                      <p className="mt-1.5 font-display text-[16.5px] font-medium tracking-[-0.03em] text-fg sm:text-[19px]">
                        Buenos días, Sofía
                      </p>
                    </div>
                    <div className="flex rounded-lg border border-fg/[0.07] bg-fg/[0.025] p-0.5" aria-hidden="true">
                      {["7D", "30D", "12M"].map((range, index) => (
                        <span
                          key={range}
                          className={
                            index === 1
                              ? "rounded-md bg-fg/[0.09] px-2 py-1 font-mono text-[8px] text-fg/80"
                              : "px-2 py-1 font-mono text-[8px] text-fg/30"
                          }
                        >
                          {range}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="flex items-center gap-1.5 text-[10px] text-fg/35">
                        Ingresos de hoy
                        <span className="h-1 w-1 rounded-full bg-fg/15" />
                        <span className="font-mono text-[8px] text-fg/25">12:48</span>
                      </p>
                      <p className="mt-1 font-display text-[30px] font-medium leading-none tracking-[-0.055em] text-fg sm:text-[34px]">
                        S/ 2,480
                        <span className="text-[17.5px] text-fg/40">.50</span>
                      </p>
                    </div>
                    <span className="mb-0.5 inline-flex items-center gap-1 rounded-full border border-mint/20 bg-mint/[0.07] px-2 py-1 font-mono text-[8.5px] text-mint">
                      <TrendingUp className="h-2.5 w-2.5" aria-hidden="true" />
                      +18.4%
                    </span>
                  </div>

                  <div className="relative mt-2">
                    <div className="pointer-events-none absolute right-1 top-0 z-10 rounded-md border border-fg/[0.09] bg-[#101a15]/95 px-2 py-1 shadow-lg">
                      <p className="font-mono text-[7px] uppercase tracking-[0.1em] text-fg/35">
                        Hoy
                      </p>
                      <p className="font-mono text-[9.5px] text-fg/80">S/ 2,480.50</p>
                    </div>
                    <svg
                      viewBox="0 0 358 130"
                      className="mt-1 h-[108px] w-full sm:h-[118px]"
                      fill="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="hero-line-gradient" x1="0" y1="120" x2="358" y2="14" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#2CE578" />
                          <stop offset="0.65" stopColor="#7CF5C4" />
                          <stop offset="1" stopColor="#33B9F8" />
                        </linearGradient>
                        <linearGradient id="hero-area-gradient" x1="179" y1="0" x2="179" y2="130" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#2CE578" stopOpacity="0.2" />
                          <stop offset="0.72" stopColor="#2CE578" stopOpacity="0.03" />
                          <stop offset="1" stopColor="#2CE578" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <g stroke="rgba(255,255,255,0.055)" strokeDasharray="3 6">
                        <line x1="0" y1="30" x2="358" y2="30" />
                        <line x1="0" y1="68" x2="358" y2="68" />
                        <line x1="0" y1="106" x2="358" y2="106" />
                      </g>
                      <motion.path
                        d={chartArea}
                        fill="url(#hero-area-gradient)"
                        initial={reduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.1, delay: 0.75 }}
                      />
                      <motion.path
                        d={chartLine}
                        stroke="url(#hero-line-gradient)"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        initial={reduceMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.8, delay: 0.55, ease: "easeInOut" }}
                      />
                      <line
                        x1="298"
                        y1="22"
                        x2="298"
                        y2="106"
                        stroke="rgba(255,255,255,0.11)"
                        strokeDasharray="2 4"
                      />
                      <circle cx="298" cy="30" r="3.2" fill="#2CE578" stroke="#0a110e" strokeWidth="2" />
                    </svg>
                  </div>

                  <div className="mt-1.5 grid grid-cols-3 gap-1.5 border-t border-fg/[0.06] pt-2.5">
                    {[
                      { label: "Pedidos", value: "148", change: "+12.8%" },
                      { label: "Reservas", value: "36", change: "+8.1%" },
                      { label: "Mensajes", value: "12", change: "+4" },
                    ].map((metric) => (
                      <div key={metric.label} className="rounded-lg bg-fg/[0.025] px-2 py-1.5">
                        <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-fg/30">
                          {metric.label}
                        </p>
                        <div className="mt-0.5 flex items-baseline justify-between gap-1">
                          <span className="font-display text-[15px] font-medium text-fg/90">
                            {metric.value}
                          </span>
                          <span className="font-mono text-[7px] text-mint/80">{metric.change}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            style={reduceMotion ? undefined : { x: leftFloatX, y: leftFloatY }}
            className="absolute left-0 top-0 z-20 hidden sm:block sm:w-[214px]"
          >
            <motion.div animate={floatTransition(7.5, 0.2)}>
              <div className="overflow-hidden rounded-2xl border border-fg/[0.1] bg-[#0c1410]/95 p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-mint/20 bg-gradient-to-br from-mint/20 to-cyan/10 font-mono text-[10.5px] font-semibold text-mint">
                    MC
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[11.5px] font-semibold text-fg/85">María Campos</p>
                    <p className="mt-0.5 text-[9.5px] text-fg/35">Balayage · 10:30 a. m.</p>
                  </div>
                  <span className="ml-auto grid h-5 w-5 shrink-0 place-items-center rounded-full border border-mint/25 bg-mint/[0.08]">
                    <Check className="h-2.5 w-2.5 text-mint" strokeWidth={3} aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between rounded-lg border border-mint/10 bg-mint/[0.045] px-2 py-1.5">
                  <span className="text-[9.5px] font-medium text-mint/90">Reserva confirmada</span>
                  <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-fg/25">
                    ahora
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            style={reduceMotion ? undefined : { x: rightFloatX, y: rightFloatY }}
            className="absolute right-0 top-[1%] z-20 hidden w-[142px] sm:block"
          >
            <motion.div animate={floatTransition(8.4, 1.1)}>
              <div className="rounded-2xl border border-fg/[0.1] bg-[#0c1410]/95 p-3.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-fg/30">
                  Conversión
                </p>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <div className="relative grid h-10 w-10 place-items-center">
                    <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" fill="none" aria-hidden="true">
                      <circle cx="20" cy="20" r="16" stroke="rgba(255,255,255,0.07)" strokeWidth="2.5" />
                      <circle
                        cx="20"
                        cy="20"
                        r="16"
                        stroke="url(#hero-line-gradient)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="100.53"
                        strokeDashoffset="32.17"
                      />
                    </svg>
                    <span className="font-mono text-[10.5px] font-medium text-fg">68%</span>
                  </div>
                  <div>
                    <p className="text-[8.5px] text-fg/35">Últimos 30 días</p>
                    <p className="mt-0.5 flex items-center gap-0.5 font-mono text-[8.5px] text-mint">
                      <TrendingUp className="h-2.5 w-2.5" aria-hidden="true" />
                      +9.2%
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            style={reduceMotion ? undefined : { x: leftFloatX, y: rightFloatY }}
            className="absolute bottom-[1%] left-0 z-20 hidden w-[220px] sm:block"
          >
            <motion.div animate={floatTransition(9, 0.7)}>
              <div className="rounded-2xl border border-fg/[0.1] bg-[#0c1410]/95 p-3.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-md border border-fg/[0.08] bg-fg/[0.04]">
                      <ArrowUpRight className="h-2.5 w-2.5 text-mint" aria-hidden="true" />
                    </span>
                    <span className="text-[10.5px] font-semibold text-fg/80">Nuevo pedido</span>
                  </div>
                  <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-fg/25">
                    #128
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between">
                  <p className="text-[9.5px] text-fg/40">Mesa 12 · 2 productos</p>
                  <p className="font-mono text-[9.5px] text-fg/75">S/ 74.00</p>
                </div>
                <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-fg/[0.06]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-mint to-cyan"
                    initial={reduceMotion ? false : { width: "0%" }}
                    whileInView={{ width: "62%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <p className="mt-1.5 flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.1em] text-mint/70">
                  <span className="h-1 w-1 rounded-full bg-mint" />
                  En cocina
                </p>
              </div>
            </motion.div>
          </motion.div>

          <div className="absolute bottom-[4%] right-0 z-20 hidden items-center gap-2 rounded-full border border-fg/[0.09] bg-[#0c1410]/90 px-3 py-2 shadow-lg backdrop-blur-xl sm:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
            </span>
            <span className="font-mono text-[7px] uppercase tracking-[0.13em] text-fg/40">
              actualizando en vivo
            </span>
          </div>
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute bottom-[14%] right-[3%] hidden flex-col items-end gap-1.5 lg:flex"
        >
          <div className="flex gap-1">
            {chartData.slice(0, 4).map((value, index) => (
              <span
                key={index}
                className="w-1 rounded-full bg-mint/25"
                style={{ height: `${Math.max(4, (value - 30) / 8)}px` }}
              />
            ))}
          </div>
          <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-fg/15">
            data / realtime
          </span>
        </div>
      </div>
    </div>
  );
}
