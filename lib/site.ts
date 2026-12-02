import {
  Bike,
  Briefcase,
  CalendarCheck,
  CalendarDays,
  Compass,
  Cpu,
  FileText,
  Folder,
  Globe,
  GraduationCap,
  Home,
  LayoutDashboard,
  Mail,
  MoreHorizontal,
  PawPrint,
  QrCode,
  Scissors,
  Search,
  ShoppingBag,
  Smartphone,
  Store,
  Target,
  Users,
  UtensilsCrossed,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const siteConfig = {
  name: "WebCity",
  tagline: "Soluciones web y conectividad",
  description:
    "Convertimos procesos manuales en aplicaciones simples y sitios web de alto rendimiento para negocios que quieren crecer.",
  email: "hola@webcity.dev",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "51900000000",
  whatsappDisplay: "+51 900 000 000",
  location: "Perú · Proyectos remotos",
  availability: "Agenda abierta para nuevos proyectos",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type NavItem = {
  index: string;
  title: string;
  subtitle: string;
  href: string;
  icon: LucideIcon;
};

export const navItems: NavItem[] = [
  {
    index: "01",
    title: "Inicio",
    subtitle: "Presentación e impacto visual",
    href: "#inicio",
    icon: Home,
  },
  {
    index: "02",
    title: "Nosotros",
    subtitle: "Identidad, historia y equipo",
    href: "#nosotros",
    icon: Users,
  },
  {
    index: "03",
    title: "Servicios",
    subtitle: "Todo lo que desarrollamos",
    href: "#servicios",
    icon: Briefcase,
  },
  {
    index: "04",
    title: "Soluciones",
    subtitle: "Problemas que resolvemos",
    href: "#soluciones",
    icon: Target,
  },
  {
    index: "05",
    title: "Proyectos",
    subtitle: "Portafolio y casos reales",
    href: "#proyectos",
    icon: Folder,
  },
  {
    index: "06",
    title: "Tecnologías",
    subtitle: "Herramientas y capacidades",
    href: "#tecnologias",
    icon: Cpu,
  },
  {
    index: "07",
    title: "Blog",
    subtitle: "Contenido y novedades",
    href: "#blog",
    icon: FileText,
  },
  {
    index: "08",
    title: "Contacto",
    subtitle: "Cotizaciones y comunicación",
    href: "#contacto",
    icon: Mail,
  },
];

export type Service = {
  index: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
};

export const services: Service[] = [
  {
    index: "01",
    title: "Sitios web & landings",
    description:
      "Sitios corporativos y landing pages que comunican tu valor, cargan rápido y trabajan por tu negocio.",
    icon: Globe,
    tags: ["Corporativa", "Landing", "Contenido"],
  },
  {
    index: "02",
    title: "Apps móviles",
    description:
      "Aplicaciones funcionales para Android e iOS, pensadas para el uso real de tus clientes.",
    icon: Smartphone,
    tags: ["Android", "iOS"],
  },
  {
    index: "03",
    title: "Tiendas online",
    description:
      "Pagos, carrito y control de stock en una experiencia de compra simple y sin fricción.",
    icon: ShoppingBag,
    tags: ["Pagos", "Stock"],
  },
  {
    index: "04",
    title: "Catálogos & reservas",
    description:
      "Catálogos digitales y sistemas de citas para que tus clientes elijan y reserven por su cuenta.",
    icon: CalendarCheck,
    tags: ["Citas", "Agenda"],
  },
  {
    index: "05",
    title: "Pedidos & delivery",
    description:
      "Apps de pedidos y delivery que conectan a tu cocina con cada cliente, en tiempo real.",
    icon: Bike,
    tags: ["Delivery", "Pedidos"],
  },
  {
    index: "06",
    title: "Paneles en tiempo real",
    description:
      "Ventas, inventario, citas y métricas en un solo lugar. Tu operación clara desde cualquier dispositivo.",
    icon: LayoutDashboard,
    tags: ["Métricas", "Admin"],
  },
  {
    index: "07",
    title: "SEO local",
    description:
      "Optimización para Google y búsquedas locales, para que te encuentren justo cuando te necesitan.",
    icon: Search,
    tags: ["Google", "Local"],
  },
];

export type Solution = {
  id: string;
  label: string;
  short: string;
  description: string;
  features: string[];
  accent: string;
  icon: LucideIcon;
};

export const solutions: Solution[] = [
  {
    id: "salones",
    label: "Salones de belleza",
    short: "Agenda llena, teléfono libre.",
    description:
      "Tus clientas reservan solas, eligen profesional y ven disponibilidad real. Tú solo te enfocas en atender.",
    features: [
      "Reservas online 24/7",
      "Selección de profesionales",
      "Horarios y disponibilidad real",
      "Citas y recordatorios automáticos",
    ],
    accent: "#2CE578",
    icon: Scissors,
  },
  {
    id: "veterinarias",
    label: "Veterinarias",
    short: "Cada mascota, una historia completa.",
    description:
      "Historial clínico, vacunas y citas en una sola ficha. Más contexto para el veterinario y más confianza para el dueño.",
    features: [
      "Historial clínico de mascotas",
      "Vacunaciones y alertas",
      "Citas y agenda médica",
      "Recordatorios automáticos",
    ],
    accent: "#33B9F8",
    icon: PawPrint,
  },
  {
    id: "tiendas",
    label: "Tiendas y negocios",
    short: "Tu operación bajo control.",
    description:
      "Inventario, ventas, clientes y reportes conectados en un solo panel. Decide con datos, no con intuición.",
    features: [
      "Control de inventario",
      "Ventas, productos y clientes",
      "Reportes claros y accionables",
      "Alertas de stock inteligentes",
    ],
    accent: "#7CF5C4",
    icon: Store,
  },
  {
    id: "restaurantes",
    label: "Restaurantes",
    short: "De la mesa a la cocina, sin errores.",
    description:
      "Menú digital QR, pedidos online y un tablero de operación que conecta cada pedido con la cocina al instante.",
    features: [
      "Menús digitales con QR",
      "Pedidos online y delivery",
      "Administración operativa",
      "Estados de cocina en vivo",
    ],
    accent: "#BEF264",
    icon: UtensilsCrossed,
  },
  {
    id: "educativas",
    label: "Instituciones educativas",
    short: "Menos papeleo, más aprendizaje.",
    description:
      "Matrículas, estudiantes, notas y plataformas educativas en un sistema claro para alumnos, docentes y administración.",
    features: [
      "Matrículas en línea",
      "Fichas de estudiantes",
      "Calificaciones y reportes",
      "Plataformas educativas",
    ],
    accent: "#5EEAD4",
    icon: GraduationCap,
  },
];

export type IndustryOption = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export const industryOptions: IndustryOption[] = [
  { id: "salon", label: "Salón de belleza", icon: Scissors },
  { id: "veterinaria", label: "Veterinaria", icon: PawPrint },
  { id: "tienda", label: "Tienda", icon: Store },
  { id: "restaurante", label: "Restaurante", icon: UtensilsCrossed },
  { id: "educativa", label: "Institución educativa", icon: GraduationCap },
  { id: "otro", label: "Otro", icon: MoreHorizontal },
];

export type SolutionOption = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export const solutionOptions: SolutionOption[] = [
  { id: "web", label: "Sitio Web/Landing", icon: Globe },
  { id: "tienda", label: "Tienda Online", icon: ShoppingBag },
  { id: "app", label: "App Móvil", icon: Smartphone },
  { id: "reservas", label: "Reservas/Citas", icon: CalendarCheck },
  { id: "menu", label: "Menú Digital/Delivery", icon: QrCode },
  { id: "panel", label: "Panel Admin", icon: LayoutDashboard },
];

export type TimelineOption = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export const timelineOptions: TimelineOption[] = [
  { id: "urgente", label: "Lo antes posible", icon: Zap },
  { id: "planificado", label: "1 a 2 meses", icon: CalendarDays },
  { id: "explorando", label: "Solo explorando", icon: Compass },
];

export type Project = {
  id: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  tags: string[];
  accent: string;
};

export const projects: Project[] = [
  {
    id: "nova",
    name: "Nova Beauty",
    category: "Salón de belleza",
    headline: "Tu tiempo, tu estilo.",
    description:
      "Reservas online, selección de profesional y recordatorios automáticos. Menos llamadas y una agenda que se llena sola.",
    tags: ["Reservas", "Pagos", "Recordatorios"],
    accent: "#2CE578",
  },
  {
    id: "vetia",
    name: "Vetia",
    category: "Clínica veterinaria",
    headline: "Cuidado que deja huella.",
    description:
      "Historial clínico, vacunas y citas en una sola ficha. Todo el contexto de cada mascota, siempre a mano.",
    tags: ["Historial", "Citas", "Alertas"],
    accent: "#33B9F8",
  },
  {
    id: "mesa12",
    name: "Mesa 12",
    category: "Restaurante",
    headline: "Sabor sin esperas.",
    description:
      "Menú QR, pedidos online y un tablero de cocina en vivo. De la mesa al plato, sin errores ni comisiones.",
    tags: ["Menú QR", "Pedidos", "Operación"],
    accent: "#BEF264",
  },
];

export type Tech = {
  name: string;
  category: string;
  mark: string;
  color: string;
};

export const technologies: Tech[] = [
  { name: "React", category: "UI", mark: "Re", color: "#61DAFB" },
  { name: "Next.js", category: "Framework", mark: "N", color: "#FFFFFF" },
  { name: "TypeScript", category: "Lenguaje", mark: "TS", color: "#3178C6" },
  { name: "Tailwind CSS", category: "Estilos", mark: "Tw", color: "#38BDF8" },
  { name: "Node.js", category: "Backend", mark: "No", color: "#8CC84B" },
  { name: "Framer Motion", category: "Motion", mark: "Fm", color: "#E7B4FF" },
  { name: "PostgreSQL", category: "Base de datos", mark: "Pg", color: "#7BA7D7" },
  { name: "Prisma", category: "ORM", mark: "Pr", color: "#A5B4FC" },
  { name: "Supabase", category: "BaaS", mark: "Sb", color: "#3ECF8E" },
  { name: "Vercel", category: "Cloud", mark: "V", color: "#FFFFFF" },
  { name: "Figma", category: "Diseño", mark: "Fi", color: "#F2A28C" },
  { name: "Stripe", category: "Pagos", mark: "St", color: "#A5B4FC" },
  { name: "React Native", category: "Mobile", mark: "RN", color: "#61DAFB" },
  { name: "Firebase", category: "Realtime", mark: "Fb", color: "#FFCA28" },
  { name: "AWS", category: "Infraestructura", mark: "Aw", color: "#FFB45E" },
  { name: "Docker", category: "DevOps", mark: "Do", color: "#69B7F5" },
];

export type Article = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  paragraphs: string[];
  takeaways: string[];
};

export const articles: Article[] = [
  {
    id: "web-o-sistema",
    category: "Estrategia",
    title: "¿Una web o un sistema? La pregunta que define tu inversión.",
    excerpt:
      "No todo negocio necesita lo mismo. Te ayudamos a distinguir una vitrina digital de una herramienta que ordena tu operación.",
    readTime: "4 min",
    date: "12 Nov 2026",
    paragraphs: [
      "Una página web presenta lo que haces. Un sistema hace que tu negocio funcione mejor: recibe pedidos, agenda citas, controla stock y te muestra qué está pasando. Ambos son valiosos, pero resuelven problemas distintos.",
      "Si tu día se va en responder mensajes, anotar pedidos en cuadernos o perseguir información entre hojas de cálculo, probablemente necesitas más que una web. Necesitas una herramienta de operación. La buena noticia: se puede empezar pequeño y crecer por etapas.",
    ],
    takeaways: [
      "Define el proceso que más tiempo te quita.",
      "Separa lo que necesitas para vender de lo que necesitas para operar.",
      "Empieza con un módulo, no con todo de golpe.",
    ],
  },
  {
    id: "reservas-online",
    category: "Operación",
    title: "Menos llamadas, más citas: el poder de reservar online.",
    excerpt:
      "Tus clientes ya buscan disponibilidad desde el celular. Si no la encuentran, la encuentran en otro lugar.",
    readTime: "5 min",
    date: "28 Oct 2026",
    paragraphs: [
      "Cada llamada interrumpida es tiempo que no dedicas a quien ya está sentado frente a ti. Un sistema de reservas permite que el cliente vea horarios reales, elija profesional y confirme solo.",
      "El cambio no es solo comodidad: reduce errores, cruces de agenda y ausencias. Con recordatorios automáticos, tu equipo deja de perseguir confirmaciones y se enfoca en entregar una gran experiencia.",
    ],
    takeaways: [
      "Disponibilidad sincronizada en tiempo real.",
      "Confirmaciones y recordatorios automáticos.",
      "Una experiencia que también comunica tu marca.",
    ],
  },
  {
    id: "adios-excel",
    category: "Datos",
    title: "Adiós al Excel: cómo se ve tu negocio en tiempo real.",
    excerpt:
      "El Excel no es el problema. El problema es decidir con datos que ya están desactualizados.",
    readTime: "6 min",
    date: "09 Oct 2026",
    paragraphs: [
      "Una hoja de cálculo es una gran herramienta personal. Pero cuando varias personas venden, atienden y actualizan stock al mismo tiempo, la información se duplica y pierde confiabilidad.",
      "Un panel en tiempo real reúne ventas, inventario y citas en una sola vista. No necesitas revisar diez archivos para saber qué producto está por agotarse o cuánto vendiste hoy. La decisión llega antes, cuando todavía puedes actuar.",
    ],
    takeaways: [
      "Un solo dato, una sola fuente de verdad.",
      "Alertas antes de que falte stock.",
      "Reportes que se entienden sin ser analista.",
    ],
  },
];
