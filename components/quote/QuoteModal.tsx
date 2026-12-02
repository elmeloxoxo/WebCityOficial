"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  LockKeyhole,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  X,
  Building2,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Logo } from "@/components/ui/Logo";
import { Magnetic } from "@/components/ui/Magnetic";
import {
  industryOptions,
  solutionOptions,
  timelineOptions,
  whatsappLink,
} from "@/lib/site";
import { cn, formatPhone } from "@/lib/utils";

type QuoteForm = {
  industry: string;
  solutions: string[];
  timeline: string;
  detail: string;
  name: string;
  business: string;
  whatsapp: string;
  email: string;
};

const initialForm: QuoteForm = {
  industry: "",
  solutions: [],
  timeline: "",
  detail: "",
  name: "",
  business: "",
  whatsapp: "",
  email: "",
};

const steps = [
  {
    label: "Rubro",
    title: "¿En qué rubro está tu negocio?",
    description:
      "Elige la opción que mejor represente tu operación. Así preparamos una propuesta con contexto real.",
  },
  {
    label: "Solución",
    title: "¿Qué necesitas construir?",
    description:
      "Selecciona todo lo que tenga sentido para ti. Si no estás seguro, lo afinamos juntos en la conversación.",
  },
  {
    label: "Alcance",
    title: "Cuéntanos un poco más.",
    description:
      "Con un plazo y el proceso que quieres mejorar, podemos darte una primera idea realista de por dónde empezar.",
  },
  {
    label: "Contacto",
    title: "¿Dónde te contactamos?",
    description:
      "Déjanos tus datos para preparar tu cotización. Sin formularios eternos ni letra chica.",
  },
] as const;

type QuoteModalProps = {
  open: boolean;
  onClose: () => void;
};

export function QuoteModal({ open, onClose }: QuoteModalProps) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [complete, setComplete] = useState(false);
  const [form, setForm] = useState<QuoteForm>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const selectedIndustry = industryOptions.find((item) => item.id === form.industry);
  const selectedTimeline = timelineOptions.find((item) => item.id === form.timeline);
  const selectedSolutions = solutionOptions.filter((item) => form.solutions.includes(item.id));

  useEffect(() => {
    if (!open) return;
    setStep(0);
    setDirection(1);
    setComplete(false);
    setForm(initialForm);
    setErrors({});
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusTimeout = window.setTimeout(() => {
      panelRef.current?.focus();
    }, 80);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimeout);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [step, complete]);

  const progress = complete ? 100 : ((step + 1) / steps.length) * 100;

  const whatsAppMessage = useMemo(() => {
    const lines = [
      "Hola WebCity 👋 Acabo de preparar una solicitud de cotización desde su web.",
      "",
      `• Rubro: ${selectedIndustry?.label ?? "No indicado"}`,
      `• Soluciones: ${selectedSolutions.map((item) => item.label).join(", ") || "No indicadas"}`,
      `• Plazo: ${selectedTimeline?.label ?? "No indicado"}`,
      `• Nombre: ${form.name.trim()}`,
      `• Negocio: ${form.business.trim()}`,
      `• WhatsApp: +51 ${formatPhone(form.whatsapp)}`,
      form.email.trim() ? `• Correo: ${form.email.trim()}` : null,
      form.detail.trim() ? `• Proceso a mejorar: ${form.detail.trim()}` : null,
      "",
      "¿Podemos coordinar una llamada para conversarlo?",
    ];

    return lines.filter((line) => line !== null).join("\n");
  }, [form, selectedIndustry, selectedSolutions, selectedTimeline]);

  function updateField<K extends keyof QuoteForm>(key: K, value: QuoteForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function toggleSolution(id: string) {
    setForm((current) => ({
      ...current,
      solutions: current.solutions.includes(id)
        ? current.solutions.filter((item) => item !== id)
        : [...current.solutions, id],
    }));
    setErrors((current) => {
      if (!current.solutions) return current;
      const next = { ...current };
      delete next.solutions;
      return next;
    });
  }

  function validateCurrentStep() {
    const nextErrors: Record<string, string> = {};

    if (step === 0 && !form.industry) {
      nextErrors.industry = "Elige el rubro que mejor describa tu negocio.";
    }

    if (step === 1 && form.solutions.length === 0) {
      nextErrors.solutions = "Selecciona al menos una solución para continuar.";
    }

    if (step === 2 && !form.timeline) {
      nextErrors.timeline = "Indícanos un plazo aproximado para tu proyecto.";
    }

    if (step === 3) {
      if (form.name.trim().length < 2) {
        nextErrors.name = "Escribe tu nombre para saber cómo llamarte.";
      }
      if (form.business.trim().length < 2) {
        nextErrors.business = "Cuéntanos el nombre de tu negocio o marca.";
      }
      if (!/^\d{9}$/.test(form.whatsapp)) {
        nextErrors.whatsapp = "Ingresa un número de 9 dígitos (sin el +51).";
      }
      if (
        form.email.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())
      ) {
        nextErrors.email = "Revisa el formato de tu correo.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleNext(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateCurrentStep()) return;

    if (step < steps.length - 1) {
      setDirection(1);
      setStep((current) => current + 1);
    } else {
      setComplete(true);
    }
  }

  function handleBack() {
    setErrors({});
    setDirection(-1);
    setStep((current) => Math.max(0, current - 1));
  }

  function goToStep(index: number) {
    if (index >= step) return;
    setErrors({});
    setDirection(-1);
    setStep(index);
  }

  const firstName = form.name.trim().split(/\s+/)[0];

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 bg-[#030705]/85 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-title"
            tabIndex={-1}
            initial={reduceMotion ? false : { opacity: 0, y: 38, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 26, scale: 0.98 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-fg/[0.1] bg-panel shadow-[0_40px_120px_-30px_var(--shadow-strong)] outline-none sm:max-w-[1050px] sm:rounded-[30px]"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,rgba(44,229,120,0.09),transparent_68%)]" />

            <div className="relative flex shrink-0 items-center justify-between gap-4 border-b border-fg/[0.07] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <Logo tagline={false} />
                <span className="hidden h-4 w-px bg-fg/10 sm:block" />
                <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.2em] text-fg/35 sm:block">
                  Cotizador de proyectos
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="hidden items-center gap-1.5 rounded-full border border-fg/[0.08] bg-fg/[0.03] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg/45 sm:flex">
                  <Clock className="h-3 w-3 text-mint" aria-hidden="true" />
                  {complete ? "Resumen listo" : `${step + 1} de 4 · 60 seg`}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar cotizador"
                  className="grid h-9 w-9 place-items-center rounded-full border border-fg/[0.09] bg-fg/[0.03] text-fg/60 transition-all duration-300 hover:border-fg/20 hover:bg-fg/[0.07] hover:text-fg"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative h-[3px] w-full shrink-0 bg-fg/[0.05]">
              <motion.div
                className="h-full bg-gradient-to-r from-mint via-[#7cf5c4] to-cyan shadow-[0_0_14px_rgba(44,229,120,0.55)]"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <p className="sr-only" aria-live="polite">
              {complete
                ? "Solicitud lista. Resumen generado."
                : `Paso ${step + 1} de 4: ${steps[step].label}`}
            </p>

            {complete ? (
              <div
                ref={scrollRef}
                className="quote-modal-scroll flex-1 overflow-y-auto px-5 py-8 sm:px-10 sm:py-10"
              >
                <div className="mx-auto max-w-[700px] text-center">
                  <motion.div
                    initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 180, damping: 16 }}
                    className="relative mx-auto grid h-24 w-24 place-items-center"
                  >
                    <div className="absolute inset-1 rounded-full bg-mint/10 blur-xl" />
                    <svg viewBox="0 0 92 92" className="success-ring relative h-24 w-24" fill="none">
                      <defs>
                        <linearGradient id="quote-check-gradient" x1="20" y1="20" x2="72" y2="74">
                          <stop stopColor="#2CE578" />
                          <stop offset="1" stopColor="#33B9F8" />
                        </linearGradient>
                      </defs>
                      <motion.circle
                        cx="46"
                        cy="46"
                        r="38"
                        stroke="rgba(44,229,120,0.22)"
                        strokeWidth="1.5"
                        initial={reduceMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                      />
                      <motion.path
                        d="M28 47.5 40.5 60 65 33"
                        stroke="url(#quote-check-gradient)"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.55, delay: 0.35, ease: "easeOut" }}
                      />
                    </svg>
                  </motion.div>

                  <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/[0.06] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-mint">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Solicitud preparada
                  </div>
                  <h2
                    id="quote-title"
                    className="mt-4 font-display text-[clamp(1.8rem,4vw,2.6rem)] font-medium leading-tight tracking-[-0.035em] text-fg"
                  >
                    Todo listo{firstName ? `, ${firstName}` : ""}.
                  </h2>
                  <p className="mx-auto mt-3 max-w-[560px] text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">
                    Tu resumen está preparado. Envíalo por WhatsApp para que nuestro equipo lo
                    revise y acelere la respuesta.
                  </p>

                  <div className="mt-7 overflow-hidden rounded-2xl border border-fg/[0.09] bg-fg/[0.025] text-left">
                    <div className="flex items-center justify-between gap-4 border-b border-fg/[0.07] px-4 py-3.5">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg/35">
                        Rubro
                      </span>
                      <span className="text-right text-[15.5px] font-medium text-fg">
                        {selectedIndustry?.label}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-b border-fg/[0.07] px-4 py-3.5">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg/35">
                        Plazo
                      </span>
                      <span className="text-right text-[15.5px] font-medium text-fg">
                        {selectedTimeline?.label}
                      </span>
                    </div>
                    <div className="border-b border-fg/[0.07] px-4 py-3.5">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg/35">
                        Soluciones
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedSolutions.map((item) => (
                          <span key={item.id} className="chip text-fg/75">
                            {item.label}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="px-4 py-3.5">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg/35">
                        Contacto
                      </span>
                      <p className="mt-2 text-[16px] font-medium text-fg">
                        {form.name} · {form.business}
                      </p>
                      <p className="mt-1 text-[14px] text-muted">
                        +51 {formatPhone(form.whatsapp)}
                        {form.email ? ` · ${form.email}` : ""}
                      </p>
                      {form.detail ? (
                        <p className="mt-2 text-[13.5px] leading-relaxed text-fg/45">
                          «{form.detail}»
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                    <Magnetic>
                      <a
                        href={whatsappLink(whatsAppMessage)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary group h-12 px-6 text-[15px] sm:h-[52px]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Acelerar respuesta por WhatsApp</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </Magnetic>
                    <button
                      type="button"
                      onClick={onClose}
                      className="btn btn-secondary h-12 px-6 text-[15px] sm:h-[52px]"
                    >
                      Cerrar
                    </button>
                  </div>

                  <p className="mt-4 flex items-center justify-center gap-1.5 text-[11.5px] leading-relaxed text-fg/35">
                    <LockKeyhole className="h-3 w-3" aria-hidden="true" />
                    Se abrirá WhatsApp con tu resumen ya escrito. Tus datos solo se usan para
                    responderte.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleNext}
                className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-[268px_minmax(0,1fr)]"
              >
                <aside className="hidden min-h-0 flex-col border-r border-fg/[0.07] bg-fg/[0.015] p-6 lg:flex">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fg/30">
                    Tu proyecto
                  </p>
                  <div className="mt-5 space-y-1">
                    {steps.map((item, index) => {
                      const isActive = index === step;
                      const isDone = index < step;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => goToStep(index)}
                          disabled={index > step}
                          className={cn(
                            "group/step flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition-colors duration-300",
                            isActive && "bg-fg/[0.045]",
                            index <= step ? "cursor-pointer" : "cursor-default opacity-45",
                          )}
                        >
                          <span
                            className={cn(
                              "grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-[11.5px] transition-all duration-300",
                              isActive &&
                                "border-mint/50 bg-mint/10 text-mint shadow-[0_0_18px_-8px_rgba(44,229,120,0.9)]",
                              isDone && "border-mint/25 bg-mint/[0.06] text-mint",
                              !isActive && !isDone && "border-fg/[0.1] text-fg/35",
                            )}
                          >
                            {isDone ? <Check className="h-3.5 w-3.5" /> : `0${index + 1}`}
                          </span>
                          <span
                            className={cn(
                              "text-[15px] font-medium transition-colors",
                              isActive ? "text-fg" : "text-fg/45",
                              isDone && "group-hover/step:text-fg/80",
                            )}
                          >
                            {item.label}
                          </span>
                          {isActive ? (
                            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_10px_rgba(44,229,120,0.8)]" />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 rounded-2xl border border-fg/[0.07] bg-fg/[0.025] p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg/30">
                        Resumen en vivo
                      </span>
                      <span className="font-mono text-[10px] text-mint/70">
                        {[form.industry, form.solutions.length > 0, form.timeline, form.name]
                          .filter(Boolean).length}
                        /4
                      </span>
                    </div>
                    {selectedIndustry || selectedSolutions.length > 0 || selectedTimeline ? (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {selectedIndustry ? (
                          <span className="chip max-w-full text-[11.5px]">{selectedIndustry.label}</span>
                        ) : null}
                        {selectedSolutions.map((item) => (
                          <span key={item.id} className="chip max-w-full text-[11.5px]">
                            {item.label}
                          </span>
                        ))}
                        {selectedTimeline ? (
                          <span className="chip max-w-full text-[11.5px]">{selectedTimeline.label}</span>
                        ) : null}
                      </div>
                    ) : (
                      <div className="mt-3 rounded-xl border border-dashed border-fg/[0.1] px-3 py-4 text-center">
                        <Sparkles className="mx-auto h-4 w-4 text-fg/20" aria-hidden="true" />
                        <p className="mt-2 text-[11.5px] leading-relaxed text-fg/25">
                          Tus elecciones aparecerán aquí mientras avanzas.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="rounded-xl border border-mint/15 bg-mint/[0.04] p-3.5">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
                        </span>
                        <span className="text-[12.5px] font-semibold text-fg/80">
                          Agenda abierta
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                        5 integrantes, una visión. Conversamos de tu proyecto sin compromiso.
                      </p>
                    </div>
                  </div>
                </aside>

                <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                  <div
                    ref={scrollRef}
                    className="quote-modal-scroll flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8"
                  >
                    <AnimatePresence mode="wait" initial={false} custom={direction}>
                      <motion.div
                        key={step}
                        initial={
                          reduceMotion ? false : { opacity: 0, x: direction > 0 ? 34 : -34 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: direction > 0 ? -26 : 26 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-mint/80">
                            Paso 0{step + 1} — {steps[step].label}
                          </span>
                          <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg/25 sm:block">
                            {step === 0
                              ? "Selección única"
                              : step === 1
                                ? "Selección múltiple"
                                : step === 2
                                  ? "Casi listo"
                                  : "Último paso"}
                          </span>
                        </div>
                        <h2
                          id="quote-title"
                          className="mt-3 font-display text-[clamp(1.55rem,3.3vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.035em] text-fg"
                        >
                          {steps[step].title}
                        </h2>
                        <p className="mt-2.5 max-w-[560px] text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[16px]">
                          {steps[step].description}
                        </p>

                        {step === 0 ? (
                          <div className="mt-6">
                            <div
                              role="radiogroup"
                              aria-label="Rubro de tu negocio"
                              className="grid grid-cols-2 gap-2.5 sm:grid-cols-3"
                            >
                              {industryOptions.map((option) => {
                                const Icon = option.icon;
                                const selected = form.industry === option.id;
                                return (
                                  <motion.button
                                    key={option.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={selected}
                                    whileTap={{ scale: 0.985 }}
                                    onClick={() => updateField("industry", option.id)}
                                    className={cn(
                                      "group/card relative flex min-h-[104px] flex-col items-start justify-between overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300",
                                      selected
                                        ? "border-mint/45 bg-mint/[0.065] shadow-[0_16px_40px_-30px_rgba(44,229,120,0.9)]"
                                        : "border-fg/[0.08] bg-fg/[0.025] hover:border-fg/[0.17] hover:bg-fg/[0.045]",
                                    )}
                                  >
                                    <span
                                      className={cn(
                                        "grid h-9 w-9 place-items-center rounded-xl border transition-all duration-300",
                                        selected
                                          ? "border-mint/30 bg-mint/10 text-mint"
                                          : "border-fg/[0.08] bg-fg/[0.03] text-fg/55 group-hover/card:text-fg",
                                      )}
                                    >
                                      <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                                    </span>
                                    <span
                                      className={cn(
                                        "mt-3 text-[14px] font-medium leading-snug sm:text-[15px]",
                                        selected ? "text-fg" : "text-fg/70",
                                      )}
                                    >
                                      {option.label}
                                    </span>
                                    <span
                                      className={cn(
                                        "absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full border transition-all duration-300",
                                        selected
                                          ? "border-mint bg-mint text-[#04110A]"
                                          : "border-fg/[0.1] bg-transparent text-transparent",
                                      )}
                                    >
                                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                                    </span>
                                  </motion.button>
                                );
                              })}
                            </div>
                            {errors.industry ? (
                              <p role="alert" className="mt-3 flex items-center gap-1.5 text-[12.5px] text-error">
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                {errors.industry}
                              </p>
                            ) : null}
                          </div>
                        ) : null}

                        {step === 1 ? (
                          <div className="mt-6">
                            <div
                              role="group"
                              aria-label="Soluciones que necesitas"
                              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
                            >
                              {solutionOptions.map((option) => {
                                const Icon = option.icon;
                                const selected = form.solutions.includes(option.id);
                                return (
                                  <motion.button
                                    key={option.id}
                                    type="button"
                                    aria-pressed={selected}
                                    whileTap={{ scale: 0.99 }}
                                    onClick={() => toggleSolution(option.id)}
                                    className={cn(
                                      "relative flex min-h-[62px] items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-300",
                                      selected
                                        ? "border-mint/45 bg-mint/[0.06]"
                                        : "border-fg/[0.08] bg-fg/[0.025] hover:border-fg/[0.17] hover:bg-fg/[0.045]",
                                    )}
                                  >
                                    <span
                                      className={cn(
                                        "grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors",
                                        selected
                                          ? "border-mint/25 bg-mint/10 text-mint"
                                          : "border-fg/[0.07] bg-fg/[0.03] text-fg/45",
                                      )}
                                    >
                                      <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                                    </span>
                                    <span
                                      className={cn(
                                        "pr-5 text-[14px] font-medium leading-snug sm:text-[15px]",
                                        selected ? "text-fg" : "text-fg/65",
                                      )}
                                    >
                                      {option.label}
                                    </span>
                                    <span
                                      className={cn(
                                        "absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-md border transition-all duration-300",
                                        selected
                                          ? "border-mint bg-mint text-[#04110A]"
                                          : "border-fg/[0.1] text-transparent",
                                      )}
                                    >
                                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                                    </span>
                                  </motion.button>
                                );
                              })}
                            </div>
                            <div className="mt-3 flex items-center justify-between gap-3">
                              {errors.solutions ? (
                                <p role="alert" className="flex items-center gap-1.5 text-[12.5px] text-error">
                                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  {errors.solutions}
                                </p>
                              ) : (
                                <p className="text-[12px] text-fg/30">
                                  Puedes elegir más de una. No necesitas tenerlo todo claro.
                                </p>
                              )}
                              {form.solutions.length > 0 ? (
                                <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mint/70">
                                  {form.solutions.length} seleccionada
                                  {form.solutions.length === 1 ? "" : "s"}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        ) : null}

                        {step === 2 ? (
                          <div className="mt-6">
                            <div className="grid gap-2.5 sm:grid-cols-3">
                              {timelineOptions.map((option) => {
                                const Icon = option.icon;
                                const selected = form.timeline === option.id;
                                return (
                                  <motion.button
                                    key={option.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={selected}
                                    whileTap={{ scale: 0.99 }}
                                    onClick={() => updateField("timeline", option.id)}
                                    className={cn(
                                      "flex min-h-[76px] flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition-all duration-300",
                                      selected
                                        ? "border-mint/45 bg-mint/[0.06]"
                                        : "border-fg/[0.08] bg-fg/[0.025] hover:border-fg/[0.17] hover:bg-fg/[0.045]",
                                    )}
                                  >
                                    <Icon
                                      className={cn(
                                        "h-4 w-4",
                                        selected ? "text-mint" : "text-fg/40",
                                      )}
                                      strokeWidth={1.8}
                                      aria-hidden="true"
                                    />
                                    <span
                                      className={cn(
                                        "mt-3 text-[14px] font-medium sm:text-[15px]",
                                        selected ? "text-fg" : "text-fg/65",
                                      )}
                                    >
                                      {option.label}
                                    </span>
                                  </motion.button>
                                );
                              })}
                            </div>
                            {errors.timeline ? (
                              <p role="alert" className="mt-3 flex items-center gap-1.5 text-[12.5px] text-error">
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                {errors.timeline}
                              </p>
                            ) : null}

                            <div className="mt-5">
                              <div className="mb-2 flex items-center justify-between">
                                <label htmlFor="detail" className="field-label mb-0">
                                  ¿Qué proceso quieres mejorar?{" "}
                                  <span className="normal-case tracking-normal text-fg/25">(opcional)</span>
                                </label>
                                <span className="font-mono text-[10.5px] text-fg/25">
                                  {form.detail.length}/280
                                </span>
                              </div>
                              <textarea
                                id="detail"
                                value={form.detail}
                                maxLength={280}
                                rows={4}
                                onChange={(event) => updateField("detail", event.target.value)}
                                placeholder="Ej.: agendas por WhatsApp, control de stock en cuaderno, pedidos que se pierden entre mensajes..."
                                className="input-field min-h-[104px] resize-none"
                              />
                            </div>
                          </div>
                        ) : null}

                        {step === 3 ? (
                          <div className="mt-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                              <div>
                                <label htmlFor="quote-name" className="field-label">
                                  Nombre <span className="text-mint">*</span>
                                </label>
                                <div className="relative">
                                  <User
                                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg/25"
                                    aria-hidden="true"
                                  />
                                  <input
                                    id="quote-name"
                                    name="name"
                                    value={form.name}
                                    onChange={(event) => updateField("name", event.target.value)}
                                    autoComplete="name"
                                    placeholder="Tu nombre"
                                    aria-invalid={Boolean(errors.name)}
                                    className="input-field pl-11"
                                  />
                                </div>
                                {errors.name ? (
                                  <p className="mt-1.5 text-[12.5px] text-error">{errors.name}</p>
                                ) : null}
                              </div>

                              <div>
                                <label htmlFor="quote-business" className="field-label">
                                  Negocio <span className="text-mint">*</span>
                                </label>
                                <div className="relative">
                                  <Building2
                                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg/25"
                                    aria-hidden="true"
                                  />
                                  <input
                                    id="quote-business"
                                    name="business"
                                    value={form.business}
                                    onChange={(event) => updateField("business", event.target.value)}
                                    autoComplete="organization"
                                    placeholder="Nombre de tu negocio"
                                    aria-invalid={Boolean(errors.business)}
                                    className="input-field pl-11"
                                  />
                                </div>
                                {errors.business ? (
                                  <p className="mt-1.5 text-[12.5px] text-error">{errors.business}</p>
                                ) : null}
                              </div>

                              <div>
                                <label htmlFor="quote-whatsapp" className="field-label">
                                  WhatsApp <span className="text-mint">*</span>
                                </label>
                                <div className="relative">
                                  <Phone
                                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg/25"
                                    aria-hidden="true"
                                  />
                                  <span className="pointer-events-none absolute left-10 top-1/2 -translate-y-1/2 border-r border-fg/10 py-1 pr-2.5 font-mono text-[12.5px] text-fg/45">
                                    +51
                                  </span>
                                  <input
                                    id="quote-whatsapp"
                                    name="whatsapp"
                                    type="tel"
                                    inputMode="numeric"
                                    value={formatPhone(form.whatsapp)}
                                    onChange={(event) =>
                                      updateField(
                                        "whatsapp",
                                        event.target.value.replace(/\D/g, "").slice(0, 9),
                                      )
                                    }
                                    autoComplete="tel-national"
                                    placeholder="987 654 321"
                                    aria-invalid={Boolean(errors.whatsapp)}
                                    className="input-field pl-[5.2rem]"
                                  />
                                </div>
                                {errors.whatsapp ? (
                                  <p className="mt-1.5 text-[12.5px] text-error">{errors.whatsapp}</p>
                                ) : null}
                              </div>

                              <div>
                                <label htmlFor="quote-email" className="field-label">
                                  Correo{" "}
                                  <span className="normal-case tracking-normal text-fg/25">(opcional)</span>
                                </label>
                                <div className="relative">
                                  <Mail
                                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg/25"
                                    aria-hidden="true"
                                  />
                                  <input
                                    id="quote-email"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={(event) => updateField("email", event.target.value)}
                                    autoComplete="email"
                                    placeholder="tu@correo.com"
                                    aria-invalid={Boolean(errors.email)}
                                    className="input-field pl-11"
                                  />
                                </div>
                                {errors.email ? (
                                  <p className="mt-1.5 text-[12.5px] text-error">{errors.email}</p>
                                ) : null}
                              </div>
                            </div>

                            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-fg/[0.07] bg-fg/[0.02] p-3.5">
                              <ShieldCheck
                                className="mt-0.5 h-4 w-4 shrink-0 text-mint/70"
                                aria-hidden="true"
                              />
                              <p className="text-[12px] leading-relaxed text-fg/40">
                                Tus datos se usan únicamente para responder a esta solicitud. Sin
                                spam, sin listas de correo y sin compartirlos con terceros.
                              </p>
                            </div>
                          </div>
                        ) : null}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="relative flex shrink-0 items-center justify-between gap-3 border-t border-fg/[0.07] bg-surface-deep/60 px-5 py-4 sm:px-8">
                    <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg/25 sm:flex">
                      <LockKeyhole className="h-3 w-3" aria-hidden="true" />
                      Datos protegidos
                    </div>
                    <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                      {step > 0 ? (
                        <button
                          type="button"
                          onClick={handleBack}
                          className="btn group h-11 border border-fg/[0.1] bg-fg/[0.02] px-4 text-[14px] text-fg/60 transition-colors hover:border-fg/20 hover:text-fg sm:h-12 sm:px-5"
                        >
                          <ArrowLeft
                            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                            aria-hidden="true"
                          />
                          Atrás
                        </button>
                      ) : null}
                      <button
                        type="submit"
                        className="btn btn-primary group ml-auto h-11 min-w-[9.5rem] px-5 text-[14px] sm:ml-0 sm:h-12 sm:px-6 sm:text-[15px]"
                      >
                        <span>{step === steps.length - 1 ? "Generar mi resumen" : "Siguiente"}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
