import {
  ArrowUpRight,
  Bike,
  CalendarCheck,
  Globe,
  LayoutDashboard,
  Search,
  ShoppingBag,
  Smartphone,
  Star,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

const cardMeta = [
  {
    className: "sm:col-span-2 lg:col-span-6 lg:row-span-2",
    delay: 0,
  },
  { className: "lg:col-span-3", delay: 0.05 },
  { className: "lg:col-span-3", delay: 0.1 },
  { className: "lg:col-span-3", delay: 0.15 },
  { className: "lg:col-span-3", delay: 0.2 },
  { className: "sm:col-span-2 lg:col-span-7", delay: 0.25 },
  { className: "sm:col-span-2 lg:col-span-5", delay: 0.3 },
];

function ServiceHeader({
  icon: Icon,
  index,
}: {
  icon: typeof Globe;
  index: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="icon-tile group-hover:border-mint/25 group-hover:bg-mint/[0.06] group-hover:text-mint">
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
      </span>
      <div className="flex items-center gap-2">
        <span className="card-label">/ {index}</span>
        <span className="grid h-7 w-7 place-items-center rounded-full border border-fg/[0.08] bg-fg/[0.02] text-fg/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-mint/30 group-hover:bg-mint/[0.05] group-hover:text-mint">
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

function ServiceCopy({
  title,
  description,
  tags,
  titleClassName,
}: {
  title: string;
  description: string;
  tags: string[];
  titleClassName?: string;
}) {
  return (
    <div className="mt-auto pt-5">
      <h3
        className={cn(
          "font-display text-[19px] font-medium leading-tight tracking-[-0.03em] text-fg transition-colors group-hover:text-fg sm:text-[20px]",
          titleClassName,
        )}
      >
        {title}
      </h3>
      <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-fg/40 sm:text-[15.5px]">
        {description}
      </p>
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-fg/[0.07] bg-fg/[0.025] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-fg/35 transition-colors group-hover:border-fg/[0.1] group-hover:text-fg/45"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="servicios" className="section border-t border-fg/[0.05]">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="03 — Servicios"
            title={
              <>
                Todo lo que desarrollamos para que tu negocio{" "}
                <span className="text-gradient-soft">trabaje mejor.</span>
              </>
            }
            description="De una web que presenta tu marca a un sistema que opera todo tu negocio. Cada pieza se construye a medida, con estándares reales y foco en el uso diario."
            className="max-w-[700px]"
          />
          <Reveal delay={0.1} className="hidden shrink-0 md:block">
            <div className="rounded-2xl border border-fg/[0.08] bg-fg/[0.02] px-4 py-3.5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.17em] text-fg/30">
                Una sola visión
              </p>
              <p className="mt-1.5 flex items-baseline gap-2 font-display text-[30px] font-medium leading-none tracking-[-0.05em] text-fg">
                07 <span className="text-[12.5px] font-normal tracking-normal text-fg/35">servicios</span>
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:auto-rows-[248px] lg:grid-cols-12">
          <Reveal className={cn("h-full", cardMeta[0].className)} delay={cardMeta[0].delay}>
            <SpotlightCard className="h-full min-h-[380px] p-5 sm:p-6">
              <ServiceHeader icon={Globe} index="01" />
              <div className="relative mt-4 min-h-[190px] flex-1 sm:min-h-[220px]">
                <div className="surface-dark absolute inset-0 overflow-hidden rounded-xl border border-fg/[0.08] bg-[#0b130f]">
                  <div className="flex items-center gap-1.5 border-b border-fg/[0.06] px-3 py-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-fg/15" />
                    <span className="h-1.5 w-1.5 rounded-full bg-fg/10" />
                    <span className="h-1.5 w-1.5 rounded-full bg-fg/[0.07]" />
                    <span className="ml-2 flex flex-1 items-center gap-1.5 rounded-md border border-fg/[0.06] bg-fg/[0.02] px-2 py-1">
                      <span className="h-1 w-1 rounded-full bg-mint/60" />
                      <span className="font-mono text-[7px] tracking-wide text-fg/30">
                        tunegocio.com
                      </span>
                    </span>
                    <span className="rounded-md border border-mint/15 bg-mint/[0.05] px-1.5 py-0.5 font-mono text-[6.5px] text-mint/70">
                      live
                    </span>
                  </div>
                  <div className="relative h-[calc(100%-33px)] overflow-hidden p-2.5">
                    <div className="relative h-full overflow-hidden rounded-lg border border-fg/[0.06] bg-[linear-gradient(145deg,#0f1c16,#0b1410)] p-3">
                      <div
                        aria-hidden="true"
                        className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-mint/10 blur-3xl"
                      />
                      <div className="relative flex items-center justify-between">
                        <span className="font-display text-[9.5px] font-semibold tracking-[-0.04em] text-fg/85">
                          LUMEN<span className="text-mint">.</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="h-1 w-4 rounded-full bg-fg/15" />
                          <span className="h-1 w-4 rounded-full bg-fg/15" />
                          <span className="h-1 w-4 rounded-full bg-fg/15" />
                          <span className="rounded-full bg-gradient-to-r from-mint to-cyan px-2 py-1 text-[5.5px] font-bold text-[#04110a]">
                            Hablemos
                          </span>
                        </div>
                      </div>
                      <div className="relative mt-5 grid grid-cols-[1fr_88px] gap-3">
                        <div>
                          <p className="font-mono text-[6px] uppercase tracking-[0.16em] text-mint/60">
                            Estudio digital
                          </p>
                          <div className="mt-2 space-y-1.5">
                            <div className="h-2 w-[88%] rounded-full bg-fg/20" />
                            <div className="h-2 w-[65%] rounded-full bg-gradient-to-r from-mint/70 to-cyan/50" />
                          </div>
                          <div className="mt-2 space-y-1">
                            <div className="h-1 w-[72%] rounded-full bg-fg/10" />
                            <div className="h-1 w-[54%] rounded-full bg-fg/10" />
                          </div>
                          <div className="mt-3 flex gap-1.5">
                            <span className="rounded-full bg-fg/80 px-2 py-1 text-[5.5px] font-bold text-[#07110b]">
                              Ver proyectos
                            </span>
                            <span className="rounded-full border border-fg/10 px-2 py-1 text-[5.5px] text-fg/40">
                              Servicios
                            </span>
                          </div>
                        </div>
                        <div className="relative overflow-hidden rounded-md border border-fg/[0.07] bg-[#0a120e]">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(51,185,248,0.18),transparent_60%)]" />
                          <div className="absolute left-2 top-2 h-5 w-5 rounded-full border border-mint/20 bg-mint/10" />
                          <div className="absolute bottom-2 left-2 right-2 space-y-1">
                            <div className="h-1 rounded-full bg-fg/15" />
                            <div className="h-1 w-2/3 rounded-full bg-fg/10" />
                          </div>
                        </div>
                      </div>
                      <div className="relative mt-3 grid grid-cols-3 gap-1.5">
                        {[0, 1, 2].map((item) => (
                          <div
                            key={item}
                            className="rounded-md border border-fg/[0.06] bg-fg/[0.03] p-1.5"
                          >
                            <div className="h-4 rounded-sm bg-gradient-to-br from-fg/[0.07] to-fg/[0.02]" />
                            <div className="mt-1 h-[2px] w-3/4 rounded-full bg-fg/15" />
                            <div className="mt-1 h-[2px] w-1/2 rounded-full bg-fg/[0.08]" />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-mint/20 bg-[#0d1a13]/90 py-1.5 pl-2 pr-2.5 shadow-lg backdrop-blur-md">
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-mint/15">
                        <ArrowUpRight className="h-2.5 w-2.5 text-mint" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[7px] text-mint">+38% conversión</span>
                    </div>
                  </div>
                </div>
              </div>
              <ServiceCopy
                title="Sitios web & landings"
                description="Páginas corporativas y landings que comunican tu valor, cargan rápido y convierten visitas en conversaciones reales."
                tags={["Corporativa", "Landing", "Contenido"]}
                titleClassName="text-[22px] sm:text-[24px]"
              />
            </SpotlightCard>
          </Reveal>

          <Reveal className={cn("h-full", cardMeta[1].className)} delay={cardMeta[1].delay}>
            <SpotlightCard className="h-full min-h-[224px] p-5">
              <Smartphone
                className="pointer-events-none absolute -bottom-7 -right-4 h-32 w-32 text-fg/[0.022] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-mint/[0.04]"
                aria-hidden="true"
              />
              <ServiceHeader icon={Smartphone} index="02" />
              <div className="relative mt-4 flex items-center gap-1.5">
                <span className="rounded-md border border-fg/[0.08] bg-fg/[0.03] px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-fg/35">
                  Android
                </span>
                <span className="rounded-md border border-fg/[0.08] bg-fg/[0.03] px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-fg/35">
                  iOS
                </span>
              </div>
              <ServiceCopy
                title="Apps móviles"
                description="Aplicaciones funcionales para Android e iOS, pensadas para el uso real de tus clientes."
                tags={["Android", "iOS"]}
              />
            </SpotlightCard>
          </Reveal>

          <Reveal className={cn("h-full", cardMeta[2].className)} delay={cardMeta[2].delay}>
            <SpotlightCard className="h-full min-h-[224px] p-5">
              <ShoppingBag
                className="pointer-events-none absolute -bottom-6 -right-3 h-28 w-28 text-fg/[0.022] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-mint/[0.04]"
                aria-hidden="true"
              />
              <ServiceHeader icon={ShoppingBag} index="03" />
              <div className="relative mt-4 flex items-center justify-between rounded-lg border border-fg/[0.06] bg-fg/[0.02] px-2.5 py-2">
                <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-fg/30">
                  Carrito
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="font-mono text-[8px] text-fg/55">3 ítems</span>
                  <span className="rounded-full bg-mint/15 px-1.5 py-0.5 font-mono text-[7px] text-mint">
                    S/ 240
                  </span>
                </span>
              </div>
              <ServiceCopy
                title="Tiendas online"
                description="Pagos, carrito y control de stock en una experiencia de compra simple y sin fricción."
                tags={["Pagos", "Stock"]}
              />
            </SpotlightCard>
          </Reveal>

          <Reveal className={cn("h-full", cardMeta[3].className)} delay={cardMeta[3].delay}>
            <SpotlightCard className="h-full min-h-[224px] p-5">
              <CalendarCheck
                className="pointer-events-none absolute -bottom-6 -right-4 h-28 w-28 text-fg/[0.022] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-mint/[0.04]"
                aria-hidden="true"
              />
              <ServiceHeader icon={CalendarCheck} index="04" />
              <div className="relative mt-4 flex items-center gap-1">
                {["L", "M", "M", "J", "V"].map((day, index) => (
                  <span
                    key={`${day}-${index}`}
                    className={cn(
                      "grid h-6 flex-1 place-items-center rounded-md border font-mono text-[7px]",
                      index === 3
                        ? "border-mint/25 bg-mint/10 text-mint"
                        : "border-fg/[0.06] bg-fg/[0.02] text-fg/25",
                    )}
                  >
                    {day}
                  </span>
                ))}
              </div>
              <ServiceCopy
                title="Catálogos & reservas"
                description="Catálogos digitales y sistemas de citas para que tus clientes elijan y reserven por su cuenta."
                tags={["Citas", "Agenda"]}
              />
            </SpotlightCard>
          </Reveal>

          <Reveal className={cn("h-full", cardMeta[4].className)} delay={cardMeta[4].delay}>
            <SpotlightCard className="h-full min-h-[224px] p-5">
              <Bike
                className="pointer-events-none absolute -bottom-6 -right-4 h-28 w-28 text-fg/[0.022] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-mint/[0.04]"
                aria-hidden="true"
              />
              <ServiceHeader icon={Bike} index="05" />
              <div className="relative mt-4 flex items-center gap-1.5 rounded-lg border border-fg/[0.06] bg-fg/[0.02] px-2.5 py-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
                </span>
                <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-fg/40">
                  Pedido en camino
                </span>
                <span className="ml-auto font-mono text-[7px] text-fg/30">08 min</span>
              </div>
              <ServiceCopy
                title="Pedidos & delivery"
                description="Apps de pedidos y delivery que conectan a tu cocina con cada cliente, en tiempo real."
                tags={["Delivery", "Pedidos"]}
              />
            </SpotlightCard>
          </Reveal>

          <Reveal className={cn("h-full", cardMeta[5].className)} delay={cardMeta[5].delay}>
            <SpotlightCard className="h-full min-h-[248px] p-5 sm:p-6">
              <div className="grid h-full items-end gap-5 sm:grid-cols-[1fr_235px]">
                <div className="flex h-full flex-col">
                  <ServiceHeader icon={LayoutDashboard} index="06" />
                  <ServiceCopy
                    title="Paneles en tiempo real"
                    description="Ventas, inventario, citas y métricas en un solo lugar. Tu operación clara desde cualquier dispositivo."
                    tags={["Métricas", "Admin"]}
                  />
                </div>
                <div className="surface-dark relative overflow-hidden rounded-xl border border-fg/[0.08] bg-[#0a130f] p-3 sm:block">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[7px] uppercase tracking-[0.13em] text-fg/30">
                      Ventas de hoy
                    </span>
                    <span className="font-mono text-[7px] text-mint">+18.4%</span>
                  </div>
                  <p className="mt-1.5 font-display text-[24px] font-medium leading-none tracking-[-0.05em] text-fg">
                    S/ 8,420
                  </p>
                  <div className="mt-3 flex h-[68px] items-end gap-1.5">
                    {[28, 44, 35, 57, 42, 72, 56, 85, 68, 100, 78, 90].map((height, index) => (
                      <span
                        key={index}
                        className={cn(
                          "flex-1 rounded-t-[2px] transition-all duration-500",
                          index === 9
                            ? "bg-gradient-to-t from-mint/35 to-mint"
                            : "bg-fg/[0.08] group-hover:bg-fg/[0.12]",
                        )}
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5 border-t border-fg/[0.06] pt-2.5">
                    <div>
                      <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-fg/25">
                        Pedidos
                      </p>
                      <p className="mt-0.5 font-display text-[14px] text-fg/80">148</p>
                    </div>
                    <div>
                      <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-fg/25">
                        Ticket promedio
                      </p>
                      <p className="mt-0.5 font-display text-[14px] text-fg/80">S/ 56.90</p>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal className={cn("h-full", cardMeta[6].className)} delay={cardMeta[6].delay}>
            <SpotlightCard className="h-full min-h-[248px] p-5 sm:p-6">
              <div className="grid h-full items-end gap-5 sm:grid-cols-[1fr_215px]">
                <div className="flex h-full flex-col">
                  <ServiceHeader icon={Search} index="07" />
                  <ServiceCopy
                    title="SEO local"
                    description="Optimización para Google y búsquedas locales, para que te encuentren justo cuando te necesitan."
                    tags={["Google", "Local"]}
                  />
                </div>
                <div className="relative overflow-hidden rounded-xl border border-fg/[0.08] bg-fg/[0.025] p-2.5 sm:block">
                  <div className="flex items-center gap-1.5 rounded-full border border-fg/[0.08] bg-fg/[0.03] px-2 py-1.5">
                    <Search className="h-2.5 w-2.5 text-fg/25" aria-hidden="true" />
                    <span className="text-[8px] text-fg/45">diseño web cerca de mí</span>
                  </div>
                  <div className="mt-2 rounded-lg border border-mint/15 bg-mint/[0.035] p-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[6.5px] text-fg/30">webcity.dev</span>
                      <span className="rounded-full bg-mint/15 px-1.5 py-0.5 font-mono text-[6px] text-mint">
                        #1
                      </span>
                    </div>
                    <p className="mt-1 text-[8.5px] font-medium leading-tight text-fg/70">
                      WebCity — Soluciones web y conectividad
                    </p>
                    <div className="mt-1.5 flex items-center gap-0.5">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="h-1.5 w-1.5 fill-mint text-mint"
                          aria-hidden="true"
                        />
                      ))}
                      <span className="ml-1 font-mono text-[6px] text-fg/25">5.0</span>
                    </div>
                  </div>
                  <div className="mt-1.5 space-y-1.5 rounded-lg border border-fg/[0.05] p-2">
                    <div className="h-1 w-3/4 rounded-full bg-fg/10" />
                    <div className="h-1 w-1/2 rounded-full bg-fg/[0.06]" />
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
