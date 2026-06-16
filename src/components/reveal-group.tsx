"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type RevealChildProps = {
  className?: string;
  style?: CSSProperties;
};

/**
 * Wraps a list of elements and reveals each one (fade + slide up) as it
 * scrolls into view. Uses IntersectionObserver — no dependencies — and
 * honours `prefers-reduced-motion` via the `.reveal` styles in globals.css.
 */
export function RevealGroup({
  children,
  className,
  staggerMs = 70,
  immediate = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Delay between consecutive items, in ms (0 = all in sync). */
  staggerMs?: number;
  /** Reveal the first N items right away on load instead of waiting for scroll. */
  immediate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const items = Array.from(root.children);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    items.forEach((el, i) => {
      if (i < immediate) {
        // Reveal on load without waiting for scroll (kept in its own frame so the transition plays).
        requestAnimationFrame(() => el.classList.add("reveal-in"));
      } else {
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div ref={ref} className={className}>
      {Children.map(children, (child, i) => {
        if (!isValidElement(child)) return child;
        const el = child as ReactElement<RevealChildProps>;
        // When `immediate` is set, only those leading items stagger; the rest
        // (revealed on scroll) get no delay so they never feel sluggish.
        const steps = immediate > 0 ? (i < immediate ? i : 0) : Math.min(i, 6);
        return cloneElement(el, {
          className: cn("reveal", el.props.className),
          style: {
            ...el.props.style,
            transitionDelay: `${steps * staggerMs}ms`,
          },
        });
      })}
    </div>
  );
}
