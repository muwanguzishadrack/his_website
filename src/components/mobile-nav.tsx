"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavLink = { label: string; href: string };

export function MobileNav({
  navLinks,
  aboutLinks,
}: {
  navLinks: NavLink[];
  aboutLinks: string[];
}) {
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const close = () => setOpen(false);
  const [home, ...rest] = navLinks;

  const linkClass =
    "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted hover:text-primary";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-full text-white transition-colors hover:bg-white/10"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {/* Click-away backdrop */}
      <button
        aria-hidden
        tabIndex={-1}
        onClick={close}
        className={cn(
          "fixed inset-0 z-40 cursor-default bg-black/30 transition-opacity duration-200",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Dropdown panel under the nav pill */}
      <div
        aria-hidden={!open}
        className={cn(
          "absolute left-0 right-0 top-full z-50 mt-2 origin-top overflow-hidden rounded-2xl border bg-popover text-popover-foreground shadow-xl transition-all duration-200 ease-out",
          open
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-95 opacity-0",
        )}
      >
        <div className="max-h-[75vh] overflow-y-auto p-3">
          <nav className="flex flex-col">
            {home && (
              <Link href={home.href} onClick={close} className={linkClass}>
                {home.label}
              </Link>
            )}

            {/* About Us — collapsible dropdown */}
            <div className="mt-1 border-t pt-1">
              <button
                type="button"
                aria-expanded={aboutOpen}
                onClick={() => setAboutOpen((v) => !v)}
                className={cn(linkClass, "flex w-full items-center justify-between")}
              >
                About Us
                <ChevronDown
                  className={cn(
                    "size-4 transition-transform duration-200",
                    aboutOpen && "rotate-180",
                  )}
                />
              </button>
              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-200 ease-out",
                  aboutOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col pl-3">
                    {aboutLinks.map((item) => (
                      <Link
                        key={item}
                        href="#about"
                        onClick={close}
                        className="rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted hover:text-primary"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-1 flex flex-col border-t pt-2">
              {rest.map((l) => (
                <Link key={l.label} href={l.href} onClick={close} className={linkClass}>
                  {l.label}
                </Link>
              ))}
            </div>

            <Link
              href="#enrol"
              onClick={close}
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-3 w-full rounded-full border-transparent bg-accent text-primary hover:bg-accent/90",
              )}
            >
              Enrol Your Child
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
