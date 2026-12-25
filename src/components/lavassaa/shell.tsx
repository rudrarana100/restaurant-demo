"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu as MenuIcon, X } from "lucide-react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { EASE, transition } from "@/lib/motion";
import { useReduced } from "@/lib/use-media";
import { Cart } from "../cart";
import { Cursor } from "./cursor";
import { StoreProvider } from "../providers";
import data from "../../../data/lavassaa";
import { tel } from "./footer";
import { BOOK, HOME, PAGES, column, primary } from "./styles";

type Curtain = { from: string; href: string; label: string };
type Site = { hour: number; setHour: (hour: number) => void; go: (href: string, label: string) => void };
const Ctx = createContext<Site | null>(null);
export const useSite = () => useContext(Ctx)!;

const pathOf = (href: string) => href.split("#")[0];

/* A link that draws the curtain before the page changes. New tabs and reduced motion skip it. */
export function SiteLink({ href, label, onClick, ...rest }: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string; label: string }) {
  const { go } = useSite();
  const pathname = usePathname();
  const reduced = useReduced();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (reduced || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || pathOf(href) === pathname) return;
        e.preventDefault();
        go(href, label);
      }}
      {...rest}
    />
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  /* every booking form starts at dinner and shares the hour a guest picks */
  const [hour, setHour] = useState(20);
  const [curtain, setCurtain] = useState<Curtain | null>(null);
  /* the curtain lifts by itself once the new page is in place */
  const isDrawn = curtain !== null && curtain.from === pathname;

  /* never leave a guest behind the curtain if a page fails to load */
  useEffect(() => {
    if (!curtain) return;
    const timer = setTimeout(() => setCurtain(null), 5000);
    return () => clearTimeout(timer);
  }, [curtain]);

  return (
    <Ctx.Provider value={{ hour, setHour, go: (href, label) => setCurtain({ from: pathname, href, label }) }}>
      <StoreProvider data={data}>
        <VStack data-site="lavassaa" className="min-h-svh gap-0 bg-paper text-ink">
          <Header />
          {children}
          <Cart />
          <Cursor />
          <AnimatePresence onExitComplete={() => setCurtain(null)}>
            {isDrawn && (
              <motion.aside
                key="curtain"
                aria-hidden
                data-tone="dark"
                className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-2 overflow-hidden"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.42, ease: EASE }}
                onAnimationComplete={(to) => {
                  if (typeof to === "object" && "y" in to && to.y === "0%") router.push(curtain.href);
                }}
              >
                <motion.span className="deva type-figure block text-brand" initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: -80 }} transition={{ duration: 0.5, ease: EASE }}>
                  लवासा
                </motion.span>
                <motion.span className="display type-2 block" initial={{ y: 120 }} animate={{ y: 0 }} exit={{ y: -40 }} transition={{ duration: 0.55, ease: EASE }}>
                  {curtain.label}
                </motion.span>
              </motion.aside>
            )}
          </AnimatePresence>
        </VStack>
      </StoreProvider>
    </Ctx.Provider>
  );
}

const onScroll = (notify: () => void) => {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
};

function Header() {
  const pathname = usePathname();
  /* clear over the photograph at the top of every page, solid once the page moves */
  const isHome = pathname === HOME;
  const isMoved = useSyncExternalStore(onScroll, () => window.scrollY > (isHome ? window.innerHeight * 0.85 : 24), () => false);
  /* at the top of the home page the name is already on the screen, set large */
  const quietly = isHome && !isMoved ? "invisible translate-y-3 opacity-0" : "";
  const sheet = useRef<HTMLDialogElement>(null);
  const close = () => sheet.current?.close();

  return (
    <motion.header layoutRoot className={`bar fixed inset-x-0 top-0 z-30 border-b transition-colors duration-300 ${isMoved ? "border-hair bg-paper" : "border-transparent bg-transparent"}`}>
      <span className={`${column} grid h-18 grid-cols-[1fr_auto_1fr] items-center gap-3 lg:h-20`}>
        <button type="button" aria-label="Open the page list" onClick={() => sheet.current?.showModal()} className="-ml-3 grid size-11 place-items-center text-ink active:opacity-60 lg:hidden">
          <MenuIcon size={20} strokeWidth={1.5} aria-hidden />
        </button>
        <HStack as="nav" aria-label="Pages" className="hidden gap-5 lg:flex">
          {PAGES.map((page) => {
            const isHere = pathname.startsWith(page.href);
            return (
              <SiteLink key={page.href} {...page} aria-current={isHere ? "page" : undefined} className={`relative flex min-h-11 items-center text-sm transition-colors ${isHere ? "text-ink" : "text-ink/75 hover:text-ink"}`}>
                {page.label}
                {isHere && <motion.span layoutId="nav-here" aria-hidden className="absolute inset-x-0 bottom-2 block h-px bg-brand" transition={transition.base} />}
              </SiteLink>
            );
          })}
        </HStack>
        <SiteLink href={HOME} label="Lavassaa" aria-label="Lavassaa, Saharanpur" className={`flex min-h-11 flex-col items-center justify-center gap-1 whitespace-nowrap text-ink transition-[opacity,translate,visibility] duration-500 ${quietly}`}>
          <span className="display royal text-2xl leading-none lg:text-3xl">Lavassaa</span>
          <span className="text-xs leading-none text-ink/75">Saharanpur</span>
        </SiteLink>
        <SiteLink href={pathname === HOME ? `${HOME}#reserve` : BOOK} label="Visit" className={`${primary} justify-self-end px-5 ${isHome && !isMoved ? "max-md:invisible" : ""}`}>Book</SiteLink>
      </span>

      <dialog ref={sheet} aria-label="Pages" className="m-0 h-dvh max-h-none w-full max-w-none bg-paper px-5 pt-3.5 pb-8 text-ink">
        <VStack className="h-full gap-0">
          <button type="button" aria-label="Close the page list" onClick={close} className="-ml-3 grid size-11 shrink-0 place-items-center active:opacity-60">
            <X size={20} strokeWidth={1.5} aria-hidden />
          </button>
          <VStack as="nav" aria-label="All pages" className="my-auto gap-0">
            {[{ href: HOME, label: "Home" }, ...PAGES].map((page) => (
              <SiteLink key={page.href} {...page} label={page.href === HOME ? "Lavassaa" : page.label} onClick={close} aria-current={pathname === page.href ? "page" : undefined} className="display flex min-h-14 items-center border-b border-hair text-3xl text-ink aria-[current=page]:text-brand">
                {page.label}
              </SiteLink>
            ))}
          </VStack>
          <VStack className="gap-1 text-base text-mute">
            <span>Every day, 11 am to midnight</span>
            <a href={tel} className="flex min-h-11 items-center text-ink tabular-nums">{data.phone}</a>
          </VStack>
        </VStack>
      </dialog>
    </motion.header>
  );
}
