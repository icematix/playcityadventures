"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = {
  slug: string;
  fileLocale: string;
  qty: number;
  name: string;
  priceGrossBeCents: number;
};

type CartContextValue = {
  lines: CartLine[];
  ready: boolean;
  count: number;
  add: (line: CartLine) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const KEY = "ca-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed)) setLines(parsed.filter((line) => line.slug && line.fileLocale));
      }
    } catch {
      /* ignore a broken cart */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      ready,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      add: (line) =>
        setLines((current) => [...current.filter((item) => item.slug !== line.slug), line]),
      remove: (slug) => setLines((current) => current.filter((item) => item.slug !== slug)),
      setQty: (slug, qty) =>
        setLines((current) =>
          current.map((item) => (item.slug === slug ? { ...item, qty } : item)),
        ),
      clear: () => setLines([]),
    }),
    [lines, ready],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
