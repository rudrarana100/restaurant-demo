"use client";

const CURVE = "cubic-bezier(0.22, 1, 0.36, 1)";

/* When a dish is added, its picture travels to the order: the panel on a wide menu page, the bar at the foot elsewhere. */
export function Served({ children, ...rest }: React.ComponentProps<"article">) {
  const serve = (e: React.MouseEvent<HTMLElement>) => {
    const button = (e.target as Element).closest("button");
    if (!button?.getAttribute("aria-label")?.startsWith("Add ")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const img = e.currentTarget.querySelector("img");
    if (!img) return;
    const from = (img.parentElement ?? img).getBoundingClientRect();
    const panel = document.querySelector('aside[aria-label="Your table"]')?.getBoundingClientRect();
    const isPanel = Boolean(panel?.width);
    const x = isPanel ? panel!.left + 48 : window.innerWidth / 2;
    const y = isPanel ? panel!.top + 104 : window.innerHeight - 48;
    const startX = from.left + from.width / 2;
    const startY = Math.min(from.top + from.height / 2, window.innerHeight - 120);

    const plate = document.createElement("img");
    plate.src = img.currentSrc || img.src;
    plate.alt = "";
    plate.className = "flying";
    document.querySelector('[data-site="lavassaa"]')!.append(plate);
    const at = (px: number, py: number, scale: number) => `translate(${px}px, ${py}px) translate(-50%, -50%) scale(${scale})`;
    plate.animate(
      [
        { transform: at(startX, startY, 1), opacity: 0 },
        { transform: at(startX, startY - 24, 1.05), opacity: 1, offset: 0.25 },
        { transform: at(x, y, 0.35), opacity: 1, offset: 0.9 },
        { transform: at(x, y, 0.3), opacity: 0 },
      ],
      { duration: 800, easing: CURVE },
    ).finished.finally(() => plate.remove());
  };
  return <article onClickCapture={serve} {...rest}>{children}</article>;
}
