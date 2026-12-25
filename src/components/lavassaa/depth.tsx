"use client";

/* The table and the name shift against each other as the mouse moves. Touch screens stay still. */
export function Depth({ className, children }: { className: string; children: React.ReactNode }) {
  const lean = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    e.currentTarget.style.setProperty("--px", (e.clientX / window.innerWidth - 0.5).toFixed(3));
    e.currentTarget.style.setProperty("--py", (e.clientY / window.innerHeight - 0.5).toFixed(3));
  };
  return <span onPointerMove={lean} className={className}>{children}</span>;
}
