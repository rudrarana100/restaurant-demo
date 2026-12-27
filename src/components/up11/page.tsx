import { ViewTransition } from "react";
import { Entrances } from "./entrances";
import { Foot } from "./foot";

/* One page. When another takes its place it fades and the next one comes up; the clock is
   carried across on its own, see clock.tsx. */
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="up-turn" exit="up-turn" default="none">
      <div className="up-page">
        <main>{children}</main>
        <Foot />
        <Entrances />
      </div>
    </ViewTransition>
  );
}
