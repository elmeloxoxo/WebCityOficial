import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  markClassName?: string;
  variant?: "default" | "compact";
  tagline?: boolean;
};

export function Logo({
  className,
  markClassName,
  variant = "default",
  tagline = true,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "surface-dark relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-[12px] border border-fg/[0.11] bg-[#0c1310] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_24px_-12px_rgba(0,0,0,0.9)]",
          markClassName,
        )}
      >
        <span className="pointer-events-none absolute inset-x-0 -top-4 h-8 bg-mint/20 blur-xl" />
        <svg
          viewBox="0 0 44 44"
          className="relative h-[26px] w-[26px]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="wc-logo-gradient" x1="8" y1="12" x2="37" y2="33" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2CE578" />
              <stop offset="1" stopColor="#33B9F8" />
            </linearGradient>
          </defs>
          <path
            d="M9.5 15.5 15.7 30.5 21.9 19.8 28.1 30.5 34.5 15.5"
            stroke="url(#wc-logo-gradient)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 33.2c4.8 3.2 21.4 3.4 27.2 0"
            stroke="#33B9F8"
            strokeOpacity="0.42"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="35.5" cy="10.8" r="1.7" fill="#2CE578" />
          <circle cx="8.7" cy="11.4" r="1" fill="#2CE578" fillOpacity="0.45" />
        </svg>
      </span>
      <span className="flex flex-col justify-center">
        <span className="font-display text-[20px] font-semibold leading-none tracking-[-0.045em] text-fg sm:text-[21px]">
          WebCity
        </span>
        {tagline && variant !== "compact" ? (
          <span className="mt-1 font-mono text-[7px] font-medium uppercase leading-none tracking-[0.24em] text-fg/35">
            Soluciones web y conectividad
          </span>
        ) : null}
      </span>
    </span>
  );
}
