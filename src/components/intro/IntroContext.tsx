"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface IntroContextValue {
  hasEnteredHome: boolean;
  enterHome: () => void;
  replayIntro: () => void;
}

const IntroContext = createContext<IntroContextValue | null>(null);

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Start directly on intro when landing at "/", skip if landing on a subpage directly
  const [hasEnteredHome, setHasEnteredHome] = useState(pathname !== "/");

  useEffect(() => {
    if (pathname !== "/") {
      setHasEnteredHome(true);
    }
  }, [pathname]);

  const enterHome = () => setHasEnteredHome(true);
  const replayIntro = () => setHasEnteredHome(false);

  return (
    <IntroContext.Provider value={{ hasEnteredHome, enterHome, replayIntro }}>
      {children}
    </IntroContext.Provider>
  );
}

export function useIntro() {
  const ctx = useContext(IntroContext);
  if (!ctx) {
    throw new Error("useIntro must be used within IntroProvider");
  }
  return ctx;
}
