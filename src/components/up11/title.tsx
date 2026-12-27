import { ClockLink } from "./clock";
import { Rise } from "./rise";
import { Wash } from "./wash";

/* The top of every page after the first: the ground of the hour, the name of the page, and the
   clock from the home page at pocket size. */
export function Title({ children }: { children: string }) {
  /* the longest word has to fit across a phone */
  const letters = Math.max(...children.split(" ").map((word) => word.length));
  return (
    <header className="up-title">
      <Wash />
      <h1 data-long={children.length > 12 ? "" : undefined} style={{ "--letters": letters } as React.CSSProperties}>
        <Rise isNow>{children}</Rise>
      </h1>
      <ClockLink />
    </header>
  );
}
