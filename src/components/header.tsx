"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HStack } from "@astryxdesign/core/Stack";
import { SITE } from "@/lib/site";
import { transition } from "@/lib/motion";
import { useStore } from "./providers";

const LINKS = [
  ["Craft", "#craft"],
  ["Menu", "#menu"],
  ["Space", "#space"],
  ["Visit", "#visit"],
];

/* The section crossing the middle of the screen, if it is one of the links. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          setActive((current) => (entry.isIntersecting ? href : current === href ? "" : current));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const [, href] of LINKS) {
      const section = document.querySelector(href);
      if (section) seen.observe(section);
    }
    return () => seen.disconnect();
  }, []);
  return active;
}

export function Header() {
  const { count, setCartOpen } = useStore();
  const active = useActiveSection();

  return (
    <header className="glass fixed inset-x-0 top-0 z-30 border-b border-hair">
      <HStack align="center" justify="between" className="mx-auto h-16 max-w-7xl px-4 sm:px-8">
        <a href="#top" className="display flex min-h-11 items-center whitespace-nowrap text-sm font-bold sm:flex-1 sm:text-lg">
          {SITE.wordmark}
        </a>
        <HStack as="nav" aria-label="Sections" className="gap-1 sm:gap-6">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} aria-current={active === href ? "location" : undefined}
              className={`relative min-h-11 items-center px-1.5 text-xs font-medium transition-colors after:absolute after:inset-x-1.5 after:bottom-2 after:h-px after:origin-left after:bg-brand after:transition-transform hover:text-ink sm:text-sm ${active === href ? "text-ink after:scale-x-100" : "text-mute after:scale-x-0"} ${href === "#space" ? "hidden sm:flex" : "flex"}`}>
              {label}
            </a>
          ))}
        </HStack>
        <HStack justify="end" className="sm:flex-1">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Cart (${count})`}
            className="flex min-h-11 items-center whitespace-nowrap text-xs font-semibold text-ink sm:border sm:border-hair sm:px-4 sm:text-sm sm:transition-colors sm:hover:border-ink/40"
          >
            Cart (<output className="price relative inline-flex overflow-hidden">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span key={count} initial={{ y: "100%" }} animate={{ y: "0%" }} exit={{ y: "-100%" }} transition={transition.fast}>
                  {count}
                </motion.span>
              </AnimatePresence>
            </output>)
          </button>
        </HStack>
      </HStack>
    </header>
  );
}
