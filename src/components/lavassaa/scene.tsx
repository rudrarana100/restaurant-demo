import { HStack, VStack } from "@astryxdesign/core/Stack";
import { Photo } from "./photo";
import { column } from "./styles";
import { Words } from "./words";

/* The top of every inner page: a dark photograph with the words low on the left. */
export function Opening({ img, id, title, height = "min-h-[64svh]", focus = "", figure, children }: { img: string; id: string; title: string; height?: string; focus?: string; figure?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section aria-labelledby={id} data-tone="dark" className={`relative flex items-end overflow-hidden ${height}`}>
      <span className="open-photo absolute inset-0"><Photo img={img} alt="" sizes="100vw" isFirst className={focus} /></span>
      <span aria-hidden className="shade-low absolute inset-0" />
      <VStack align="start" className={`${column} on-load relative gap-5 pt-32 pb-12 lg:pb-16`}>
        {figure}
        <h1 id={id} className="display royal type-1 max-w-[16ch]"><Words>{title}</Words></h1>
        {children}
      </VStack>
    </section>
  );
}

/* The dark split band: a photograph to the edge of the page, words beside it. */
export function Band({ img, alt, id, isFlipped = false, children }: { img: string; alt: string; id: string; isFlipped?: boolean; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} data-tone="dark" className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[repeat(2,minmax(0,1fr))]">
      <figure className={`photo-in relative aspect-4/3 w-full overflow-hidden lg:aspect-auto lg:min-h-152 ${isFlipped ? "lg:order-2" : ""}`}>
        <Photo img={img} alt={alt} sizes="(min-width: 1024px) 50vw, 100vw" />
      </figure>
      <HStack align="center" className={`w-full max-w-xl px-5 py-14 sm:px-8 lg:py-24 ${isFlipped ? "lg:justify-self-end lg:pr-16" : "lg:pl-16"}`}>
        <VStack align="start" className="lv-rise w-full gap-5">{children}</VStack>
      </HStack>
    </section>
  );
}

/* A photograph that opens from a frame to the whole screen while the page holds still. */
export function Stage({ img, alt, id, title, children }: { img: string; alt: string; id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} data-tone="dark" className="stage">
      <span className="stage-pin flex items-end overflow-hidden">
        <span className="stage-photo absolute inset-0">
          <Photo img={img} alt={alt} sizes="100vw" className="object-[42%_center] lg:object-center" />
          <span aria-hidden className="shade-low absolute inset-0" />
        </span>
        <VStack align="start" className={`${column} relative gap-5 pb-14 lg:pb-20`}>
          <h2 id={id} className="display royal type-1 max-w-[12ch]"><Words>{title}</Words></h2>
          {children}
        </VStack>
      </span>
    </section>
  );
}
