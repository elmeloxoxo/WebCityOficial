"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Plus, Sparkles } from "lucide-react";
import { useState } from "react";
import { QuoteButton } from "@/components/quote/QuoteButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { articles } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Blog() {
  const [openId, setOpenId] = useState<string | null>(articles[0]?.id ?? null);
  const reduceMotion = useReducedMotion();

  return (
    <section id="blog" className="section border-t border-fg/[0.05]">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="07 — Blog"
            title={
              <>
                Ideas para{" "}
                <span className="text-gradient-soft">construir mejor.</span>
              </>
            }
            description="Notas sobre producto, operación y el trabajo de digitalizar un negocio sin perder la cabeza. Sin humo, con experiencia real."
            className="max-w-[700px]"
          />
          <Reveal delay={0.1} className="hidden shrink-0 md:block">
            <div className="flex items-center gap-2 rounded-full border border-fg/[0.08] bg-fg/[0.02] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg/30">
              <span className="h-1 w-1 rounded-full bg-mint" />
              03 notas · 15 min de lectura
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:gap-12">
          <Reveal>
            <div className="border-t border-fg/[0.08]">
              {articles.map((article, index) => {
                const isOpen = openId === article.id;

                return (
                  <article
                    key={article.id}
                    className={cn(
                      "border-b border-fg/[0.08] transition-colors duration-300",
                      isOpen && "bg-fg/[0.018]",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : article.id)}
                      aria-expanded={isOpen}
                      aria-controls={`article-${article.id}`}
                      className="group flex w-full items-start gap-4 px-1 py-5 text-left sm:gap-5 sm:px-4 sm:py-6"
                    >
                      <span className="mt-1 font-mono text-[9.5px] tracking-[0.1em] text-fg/20">
                        0{index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className="rounded-full border border-mint/15 bg-mint/[0.045] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-mint/75">
                            {article.category}
                          </span>
                          <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-fg/25">
                            {article.date} · {article.readTime}
                          </span>
                        </span>
                        <span className="mt-2.5 block text-balance font-display text-[17.5px] font-medium leading-snug tracking-[-0.025em] text-fg/80 transition-colors group-hover:text-fg sm:text-[20px]">
                          {article.title}
                        </span>
                        <span
                          className={cn(
                            "mt-1.5 block text-pretty text-[15px] leading-relaxed text-fg/35",
                            isOpen ? "line-clamp-none" : "line-clamp-2",
                          )}
                        >
                          {article.excerpt}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "rotate-45 border-mint/30 bg-mint/[0.07] text-mint"
                            : "border-fg/[0.09] bg-fg/[0.02] text-fg/35 group-hover:border-fg/20 group-hover:text-fg/60",
                        )}
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`article-${article.id}`}
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="grid gap-6 pb-6 pl-[2.35rem] pr-2 sm:grid-cols-[1.1fr_0.9fr] sm:pl-[4.3rem] sm:pr-14">
                            <div className="space-y-3">
                              {article.paragraphs.map((paragraph) => (
                                <p
                                  key={paragraph}
                                  className="text-pretty text-[16px] leading-[1.75] text-fg/45"
                                >
                                  {paragraph}
                                </p>
                              ))}
                            </div>
                            <div className="h-fit rounded-2xl border border-fg/[0.07] bg-fg/[0.022] p-4">
                              <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.15em] text-mint/70">
                                <Sparkles className="h-3 w-3" aria-hidden="true" />
                                Qué te llevas
                              </p>
                              <ul className="mt-3 space-y-2.5">
                                {article.takeaways.map((takeaway) => (
                                  <li
                                    key={takeaway}
                                    className="flex items-start gap-2 text-[13.5px] leading-relaxed text-fg/45"
                                  >
                                    <span className="mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-mint/20 bg-mint/[0.06]">
                                      <Check
                                        className="h-2 w-2 text-mint"
                                        strokeWidth={3}
                                        aria-hidden="true"
                                      />
                                    </span>
                                    {takeaway}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <aside className="lg:sticky lg:top-[108px]">
              <div className="promo-panel relative overflow-hidden rounded-[26px] border border-mint/[0.13] p-5 sm:p-6">
                <div
                  aria-hidden="true"
                  className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-fg/[0.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-6 -top-6 h-40 w-40 animate-spin-slow rounded-full border border-dashed border-mint/[0.08]"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/[0.06] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.15em] text-mint">
                    <span className="h-1 w-1 rounded-full bg-mint" />
                    detrás del blog
                  </span>
                  <h3 className="mt-4 font-display text-[27px] font-medium leading-[1.08] tracking-[-0.04em] text-fg">
                    La ciudad se construye conversando.
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-fg/40">
                    ¿Tienes un proceso que te quita tiempo o una idea que no sabes por dónde
                    empezar? Cuéntanosla. La mejor solución casi siempre empieza con una buena
                    pregunta.
                  </p>
                  <div className="mt-5">
                    <QuoteButton
                      variant="secondary"
                      className="h-11 w-full px-4 text-[14px]"
                      magnetic={false}
                    >
                      Solicitar una cotización
                    </QuoteButton>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-[12px] text-fg/25">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
                    </span>
                    Agenda abierta para nuevos proyectos
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-fg/[0.07] bg-fg/[0.02] p-4">
                  <p className="font-display text-[27px] font-medium leading-none tracking-[-0.05em] text-fg/80">
                    03
                  </p>
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-fg/25">
                    notas escritas
                  </p>
                </div>
                <div className="rounded-xl border border-fg/[0.07] bg-fg/[0.02] p-4">
                  <p className="font-display text-[27px] font-medium leading-none tracking-[-0.05em] text-fg/80">
                    15<span className="text-[15px] text-fg/30"> min</span>
                  </p>
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-fg/25">
                    de lectura
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-fg/[0.07] pt-4">
                <span className="grid h-6 w-6 place-items-center rounded-full border border-fg/[0.08] bg-fg/[0.03]">
                  <Sparkles className="h-2.5 w-2.5 text-mint/70" aria-hidden="true" />
                </span>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-fg/25">
                  escrito por el equipo WebCity
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
