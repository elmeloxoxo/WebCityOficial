"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const nextLabel = theme === "light" ? "modo oscuro" : "modo claro";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Cambiar a ${nextLabel}`}
      aria-pressed={theme === "light"}
      title={`Cambiar a ${nextLabel}`}
      className={`theme-toggle group grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-fg/[0.09] bg-fg/[0.03] text-fg/65 transition-all duration-300 hover:border-mint/35 hover:bg-mint/[0.07] hover:text-mint ${className ?? ""}`}
    >
      <Sun className="theme-icon-sun h-[17px] w-[17px]" strokeWidth={1.8} aria-hidden="true" />
      <Moon className="theme-icon-moon h-[17px] w-[17px]" strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
