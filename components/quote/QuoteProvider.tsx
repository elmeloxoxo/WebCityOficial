"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { QuoteModal } from "@/components/quote/QuoteModal";

type QuoteContextValue = {
  openQuote: () => void;
  closeQuote: () => void;
  isOpen: boolean;
};

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error("useQuote debe usarse dentro de QuoteProvider");
  }
  return context;
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openQuote = useCallback(() => setIsOpen(true), []);
  const closeQuote = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ openQuote, closeQuote, isOpen }),
    [openQuote, closeQuote, isOpen],
  );

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <QuoteModal open={isOpen} onClose={closeQuote} />
    </QuoteContext.Provider>
  );
}
