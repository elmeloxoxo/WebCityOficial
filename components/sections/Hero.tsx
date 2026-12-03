"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import type { Variants } from "framer-motion";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { QuoteButton } from "@/components/quote/QuoteButton";
import { Magnetic } from "@/components/ui/Magnetic";

const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const heroStats = [
  { value: "05", label: "Rubros entendidos" },
  { value: "07", label: "Servicios a medida" },
  { value: "100%", label: "Diseño + código propio" },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="inicio" className="relative overflow-hidden pb-16 pt-[124px] sm:pb-20 sm:pt-[140px] lg:pb-24 lg:pt-[168px]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-[8%] h-[560px] w-[950px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(44,229,120,0.075),transparent_65%)] blur-2xl" />
        <div className="hero-arc left-1/2 top-[18%] h-[780px] w-[780px] -translate-x-1/2 opacity-60" />
        <div className="hero-arc left-1/2 top-[26%] h-[560px] w-[560px] -translate-x-1/2 opacity-40" />
        <div className="absolute right-[4%] top-[58%] hidden items-center gap-2 xl:flex">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-fg/20">
            desde perú
          </span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-fg/15" />
        </div>
      </div>

      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 xl:gap-12">
        <motion.div
          variants={stagger}
          initial={reduceMotion ? "show" : "hidden"}
          animate="show"
          className="relative z-10 max-w-[650px]"
        >
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-fg/[0.09] bg-fg/[0.03] py-1.5 pl-2 pr-3.5 backdrop-blur-xl">
              <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-mint/10">
                <span className="absolute h-2 w-2 animate-pulse-soft rounded-full bg-mint/30" />
                <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_8px_rgba(44,229,120,0.9)]" />
              </span>
              <span className="font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-fg/60">
                Startup tecnológica · Perú
              </span>
            </span>
            <span className="hidden items-center gap-2 text-[13px] text-fg/30 sm:flex">
              <span className="h-3 w-px bg-fg/15" />
              Agenda abierta para nuevos proyectos
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-balance font-display text-[clamp(2.65rem,5.6vw,4.9rem)] font-medium leading-[0.99] tracking-[-0.055em] text-fg"
          >
            Transformamos ideas en{" "}
            <span className="text-gradient">soluciones que impulsan el futuro</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-[590px] text-pretty text-[16.5px] leading-[1.7] text-muted sm:text-[18px]"
          >
            Convertimos procesos manuales en aplicaciones simples y sitios web de alto
            rendimiento: pedidos, reservas, catálogos, membresías y atención al cliente.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <QuoteButton className="w-full sm:w-auto">Solicitar una cotización</QuoteButton>
            <Magnetic className="w-full sm:w-auto">
              <a
                href="#servicios"
                className="btn btn-secondary group w-full sm:w-auto"
              >
                <span>Conocer servicios</span>
                <ArrowRight
                  className="h-4 w-4 text-mint transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </Magnetic>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-5 flex items-center gap-2 text-[13px] text-fg/35">
            <ShieldCheck className="h-3.5 w-3.5 text-mint/60" aria-hidden="true" />
            Sin compromiso · Conversación directa con el equipo
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 grid max-w-[520px] grid-cols-3 gap-4 border-t border-fg/[0.08] pt-5"
          >
            {heroStats.map((stat, index) => (
              <div
                key={stat.label}
                className={
                  index > 0
                    ? "border-l border-fg/[0.07] pl-4 sm:pl-5"
                    : "pr-3"
                }
              >
                <p className="font-display text-[22px] font-medium tracking-[-0.04em] text-fg sm:text-[25px]">
                  {stat.value}
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-fg/35 sm:text-[13px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 lg:pl-2"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
