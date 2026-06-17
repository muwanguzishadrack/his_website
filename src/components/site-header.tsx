"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SiteHeader({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      // Threshold: roughly the hero section height (fall back to viewport).
      const hero = document.getElementById("hero");
      const threshold = hero ? hero.offsetHeight : window.innerHeight;

      if (y <= threshold) {
        // Still over the hero — always show.
        setHidden(false);
      } else if (y > lastY.current + 4) {
        // Scrolling down past the hero — hide.
        setHidden(true);
      } else if (y < lastY.current - 4) {
        // Scrolling up — show.
        setHidden(false);
      }

      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 px-4 pt-4 transition-transform duration-300 ease-out sm:px-6",
        hidden ? "-translate-y-[150%]" : "translate-y-0",
      )}
    >
      {children}
    </header>
  );
}
