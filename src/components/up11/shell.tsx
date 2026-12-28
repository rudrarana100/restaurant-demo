"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { TopNav, TopNavItem } from "@astryxdesign/core/TopNav";
import data from "../../../data/up11";
import { usePart, useWas } from "./hour";
import { HOME, HOURS, PAGES } from "./links";
import { RootNow } from "./now-script";
import { firstPhotos, photoFile } from "./photo";
import { useTurning } from "./turn";
import { up11Theme } from "./up11";

/* The whole site stands in one part of the day: every page takes its ground from here. */
export function Shell({ children }: { children: React.ReactNode }) {
  const part = usePart();
  const was = useWas();
  const pathname = usePathname();
  /* on the page that runs through the day the sky goes up to the top edge */
  const isSky = pathname === HOURS;
  const top = useRef<HTMLElement>(null);
  useTurning(pathname, top);

  /* the photos the other pages open with, once this one has all of its own */
  useEffect(() => {
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    let timer: ReturnType<typeof setTimeout>;
    const fetchAhead = () => (timer = setTimeout(() => firstPhotos.forEach((photo) => (new Image().src = photoFile(photo))), 1500));
    if (document.readyState === "complete") fetchAhead();
    else window.addEventListener("load", fetchAhead, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", fetchAhead);
    };
  }, []);

  /* The phone browser's own bar takes the colour of the page. Next writes that tag again for
     every page, so watch for new ones. The tag below is for the moments when there is none. It
     waits until the hour has stopped running: reading a colour back is slow on a phone. */
  useEffect(() => {
    if (!part) return;
    const pages = new MutationObserver(() => paint());
    let ground = "";
    const paint = () => document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => (meta.content = ground));
    const settled = setTimeout(() => {
      ground = getComputedStyle(top.current!).getPropertyValue(isSky ? "--sky" : "--hour");
      paint();
      pages.observe(document.head, { childList: true });
    }, 400);
    return () => {
      clearTimeout(settled);
      pages.disconnect();
    };
  }, [part, isSky]);

  return (
    <Theme theme={up11Theme} mode="light">
      <meta name="theme-color" content="#f8f0e3" />
      <div data-site="up11" data-part={part ?? "afternoon"} data-was={was ?? undefined} suppressHydrationWarning>
        <RootNow />
        <header ref={top} className="up-top" data-sky={isSky ? "" : undefined}>
          <TopNav
            label="Pages"
            heading={
              <Link href={HOME} className="up-board" aria-label={`${data.nameTop} ${data.nameBottom}, home`}>
                <span>{data.nameTop}</span>
                <span>{data.nameBottom}</span>
              </Link>
            }
            endContent={
              <div className="up-links">
                {PAGES.map((page) => (
                  <TopNavItem key={page.href} as={Link} href={page.href} label={page.label} isSelected={pathname === page.href || pathname.startsWith(`${page.href}/`)} />
                ))}
              </div>
            }
          />
          <p className="up-sample">{data.words.sample}</p>
        </header>
        {children}
      </div>
    </Theme>
  );
}
