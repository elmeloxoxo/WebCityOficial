"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageCircle,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { QuoteButton } from "@/components/quote/QuoteButton";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { cn } from "@/lib/utils";
import { navItems, siteConfig, whatsappLink } from "@/lib/site";

const primaryLinks = [
  navItems.find((item) => item.href === "#nosotros")!,
  navItems.find((item) => item.href === "#servicios")!,
  navItems.find((item) => item.href === "#soluciones")!,
  navItems.find((item) => item.href === "#proyectos")!,
];

const whatsappNavMessage =
  "Hola WebCity 👋 Vi su web y quiero conversar sobre un proyecto. ¿Podemos coordinar una llamada?";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 18);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.replace("#", "")))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-32% 0px -56% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    function handleChange(event: MediaQueryListEvent) {
      if (event.matches) setMobileOpen(false);
    }

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!menuOpen) return;
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen && !mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen, mobileOpen]);

  function openMegaMenu() {
    setMobileOpen(false);
    setMenuOpen((current) => !current);
  }

  function openMobileMenu() {
    setMenuOpen(false);
    setMobileOpen((current) => !current);
  }

  function closeAll() {
    setMenuOpen(false);
    setMobileOpen(false);
  }

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="fixed inset-0 z-30 bg-[#030705]/55 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        ) : null}
      </AnimatePresence>

      <div className="shell relative z-40 pt-3 sm:pt-4">
        <div className="relative">
          <nav
            aria-label="Navegación principal"
            className={cn(
              "flex h-[64px] items-center justify-between gap-4 rounded-2xl border px-3 transition-all duration-500 sm:px-4",
              scrolled || menuOpen || mobileOpen
                ? "border-fg/[0.09] bg-panel/[0.88] shadow-[0_20px_60px_-28px_var(--shadow-strong)] backdrop-blur-2xl"
                : "border-fg/[0.06] bg-panel/45 backdrop-blur-md",
            )}
          >
            <a
              href="#inicio"
              onClick={closeAll}
              className="group shrink-0 rounded-xl pr-2 transition-opacity hover:opacity-90"
              aria-label="WebCity — ir al inicio"
            >
              <Logo />
            </a>

            <div className="hidden items-center gap-1 lg:flex">
              {primaryLinks.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative rounded-lg px-3 py-2 text-[15.5px] font-medium transition-colors duration-300",
                      isActive ? "text-fg" : "text-fg/50 hover:text-fg",
                    )}
                  >
                    {item.title}
                    {isActive ? (
                      <motion.span
                        layoutId="navbar-active-dot"
                        className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-mint shadow-[0_0_8px_rgba(44,229,120,0.9)]"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    ) : null}
                  </a>
                );
              })}

              <span className="mx-1.5 h-4 w-px bg-fg/[0.09]" aria-hidden="true" />

              <button
                type="button"
                onClick={openMegaMenu}
                aria-expanded={menuOpen}
                aria-controls="mega-menu"
                className={cn(
                  "group flex items-center gap-1.5 rounded-lg px-3 py-2 text-[15.5px] font-medium transition-colors duration-300",
                  menuOpen ? "text-fg" : "text-fg/50 hover:text-fg",
                )}
              >
                <Menu className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                Menú
                <ChevronDown
                  className={cn(
                    "h-3 w-3 transition-transform duration-300",
                    menuOpen && "rotate-180",
                  )}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={whatsappLink(whatsappNavMessage)}
                target="_blank"
                rel="noreferrer"
                aria-label="Escribir a WebCity por WhatsApp"
                className="group hidden h-9 w-9 place-items-center rounded-full border border-fg/[0.09] bg-fg/[0.025] text-fg/55 transition-all duration-300 hover:border-mint/30 hover:bg-mint/[0.06] hover:text-mint sm:grid"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </a>

              <ThemeToggle />

              <div className="hidden sm:block">
                <QuoteButton className="h-10 px-4 text-[15px] sm:h-10 sm:px-4" showArrow={false}>
                  Cotizar
                </QuoteButton>
              </div>

              <button
                type="button"
                onClick={openMobileMenu}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
                className="grid h-10 w-10 place-items-center rounded-xl border border-fg/[0.09] bg-fg/[0.03] text-fg/70 transition-all duration-300 hover:border-fg/20 hover:text-fg lg:hidden"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {menuOpen ? (
              <motion.div
                id="mega-menu"
                initial={{ opacity: 0, y: -10, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.99 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 right-0 top-[calc(100%+10px)] hidden origin-top overflow-hidden rounded-[26px] border border-fg/[0.09] bg-panel/95 shadow-[0_40px_100px_-30px_var(--shadow-strong)] backdrop-blur-2xl lg:block"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_top,rgba(44,229,120,0.08),transparent_70%)]" />
                <div className="relative grid grid-cols-[minmax(0,1fr)_296px]">
                  <div className="p-4">
                    <div className="flex items-center justify-between px-2 pb-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fg/30">
                        Explora WebCity
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-fg/20">
                        08 secciones
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-0.5">
                      {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeSection === item.href.replace("#", "");
                        return (
                          <a
                            key={item.href}
                            href={item.href}
                            onClick={closeAll}
                            className={cn(
                              "group/item relative flex items-start gap-3 rounded-xl p-3 transition-colors duration-300 hover:bg-fg/[0.04]",
                              isActive && "bg-fg/[0.025]",
                            )}
                          >
                            <span
                              className={cn(
                                "grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border transition-all duration-300",
                                isActive
                                  ? "border-mint/25 bg-mint/[0.08] text-mint"
                                  : "border-fg/[0.07] bg-fg/[0.025] text-fg/40 group-hover/item:border-mint/20 group-hover/item:text-mint",
                              )}
                            >
                              <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1 pt-0.5">
                              <span className="flex items-center gap-2">
                                <span className="text-[16px] font-semibold text-fg/85 transition-colors group-hover/item:text-fg">
                                  {item.title}
                                </span>
                                <span className="font-mono text-[9.5px] text-fg/20">
                                  {item.index}
                                </span>
                              </span>
                              <span className="mt-0.5 block truncate text-[14px] leading-relaxed text-fg/35">
                                {item.subtitle}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="mt-1 h-3.5 w-3.5 shrink-0 text-fg/15 transition-all duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-mint"
                              aria-hidden="true"
                            />
                          </a>
                        );
                      })}
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-4 rounded-xl border border-fg/[0.06] bg-fg/[0.02] px-3.5 py-2.5">
                      <span className="flex items-center gap-2 text-[13px] text-fg/35">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
                        </span>
                        {siteConfig.availability}
                      </span>
                      <a
                        href={whatsappLink(whatsappNavMessage)}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-1.5 text-[13.5px] font-semibold text-fg/65 transition-colors hover:text-mint"
                      >
                        Escríbenos
                        <ArrowUpRight
                          className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>

                  <aside className="promo-panel m-3 ml-0 flex flex-col rounded-[20px] border border-mint/[0.13] p-5">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-mint/20 bg-mint/[0.06] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-mint">
                      <span className="h-1 w-1 rounded-full bg-mint" />
                      Empecemos
                    </span>
                    <h3 className="mt-4 font-display text-[25px] font-medium leading-[1.12] tracking-[-0.035em] text-fg">
                      Tu próxima idea merece una buena base.
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-fg/45">
                      Web, app o sistema a medida. Te ayudamos a convertirlo en algo que
                      realmente funcione.
                    </p>

                    <ul className="mt-5 space-y-2">
                      {["Diagnóstico sin costo", "Propuesta clara y realista", "Código propio, sin ataduras"].map(
                        (item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-[13px] text-fg/55"
                          >
                            <span className="grid h-4 w-4 place-items-center rounded-full border border-mint/20 bg-mint/[0.07]">
                              <Check className="h-2.5 w-2.5 text-mint" strokeWidth={3} aria-hidden="true" />
                            </span>
                            {item}
                          </li>
                        ),
                      )}
                    </ul>

                    <div className="mt-auto pt-6" onClick={() => setMenuOpen(false)}>
                      <QuoteButton
                        className="h-11 w-full px-4 text-[15px]"
                        magnetic={false}
                      >
                        Cotizar mi proyecto
                      </QuoteButton>
                      <div className="mt-3 flex items-center justify-center gap-2 text-[11.5px] text-fg/25">
                        <span className="flex -space-x-1.5">
                          {["bg-mint/70", "bg-cyan/60", "bg-[#7cf5c4]/60", "bg-[#b9ffd6]/50"].map(
                            (color, index) => (
                              <span
                                key={color}
                                className={cn(
                                  "h-4 w-4 rounded-full border border-panel",
                                  color,
                                )}
                                style={{ opacity: 1 - index * 0.12 }}
                              />
                            ),
                          )}
                        </span>
                        5 integrantes, una visión
                      </div>
                    </div>
                  </aside>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-20 overflow-y-auto bg-panel/[0.98] pt-[88px] backdrop-blur-2xl lg:hidden"
          >
            <div className="shell pb-10">
              <div className="flex items-center justify-between border-b border-fg/[0.08] pb-4">
                <div>
                  <div className="eyebrow">
                    <span className="eyebrow-dot" />
                    Menú
                  </div>
                  <p className="mt-2 font-display text-2xl font-medium tracking-[-0.03em] text-fg">
                    Explora WebCity.
                  </p>
                </div>
                <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg/25 sm:block">
                  08 secciones
                </span>
              </div>

              <div className="mt-2 grid gap-1">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.03 + index * 0.035 }}
                      className="group flex items-center gap-3.5 rounded-xl border-b border-fg/[0.055] py-3.5 transition-colors active:bg-fg/[0.04]"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-fg/[0.08] bg-fg/[0.03] text-fg/45 transition-colors group-hover:text-mint">
                        <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline gap-2">
                          <span className="text-[17px] font-medium text-fg/85">{item.title}</span>
                          <span className="font-mono text-[9.5px] text-fg/20">{item.index}</span>
                        </span>
                        <span className="mt-0.5 block text-[14px] text-fg/35">{item.subtitle}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 text-fg/20" aria-hidden="true" />
                    </motion.a>
                  );
                })}
              </div>

              <div className="mt-7 grid gap-2.5">
                <div onClick={closeAll}>
                  <QuoteButton className="h-12 w-full" magnetic={false}>
                    Solicitar una cotización
                  </QuoteButton>
                </div>
                <a
                  href={whatsappLink(whatsappNavMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary h-12 w-full"
                >
                  <MessageCircle className="h-4 w-4 text-mint" aria-hidden="true" />
                  Hablar por WhatsApp
                </a>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-fg/[0.06] pt-5 text-[12.5px] text-fg/30">
                <span>{siteConfig.location}</span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-fg"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
