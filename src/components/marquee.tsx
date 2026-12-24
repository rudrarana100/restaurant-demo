import { HStack } from "@astryxdesign/core/Stack";
import { MARQUEE } from "@/lib/site";

/* Each half holds the line three times, so it outruns very wide screens. */
const half = Array.from({ length: 3 }, () => MARQUEE).flat();

export function Marquee() {
  return (
    <section aria-label="House standards" className="overflow-hidden border-b border-hair py-5 sm:py-6">
      <ul className="sr-only">
        {MARQUEE.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <HStack aria-hidden className="marquee w-max gap-0">
        {[0, 1].map((copy) => (
          <HStack key={copy} className="shrink-0 gap-0">
            {half.map((line, i) => (
              <span key={i} className="display flex items-center text-sm font-medium tracking-normal whitespace-nowrap text-ink sm:text-base">
                {line}
                <span className="px-6 text-brand sm:px-8">·</span>
              </span>
            ))}
          </HStack>
        ))}
      </HStack>
    </section>
  );
}
