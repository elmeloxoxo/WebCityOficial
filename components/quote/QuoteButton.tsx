"use client";

import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { useQuote } from "@/components/quote/QuoteProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/utils";

type QuoteButtonProps = {
  children?: ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
  showArrow?: boolean;
  magnetic?: boolean;
};

export function QuoteButton({
  children = "Solicitar una cotización",
  className,
  variant = "primary",
  showArrow = true,
  magnetic = true,
}: QuoteButtonProps) {
  const { openQuote } = useQuote();

  const button = (
    <button
      type="button"
      onClick={openQuote}
      aria-haspopup="dialog"
      className={cn(
        "btn group",
        variant === "primary" ? "btn-primary" : "btn-secondary",
        className,
      )}
    >
      <span>{children}</span>
      {showArrow ? (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={2}
          aria-hidden="true"
        />
      ) : null}
    </button>
  );

  if (!magnetic) return button;

  return <Magnetic className="inline-flex">{button}</Magnetic>;
}
