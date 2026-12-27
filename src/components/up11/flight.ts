/* A photo that is on two pages flies from its place on one to its place on the other: from a
   shelf to its own page, and back again with the back button. The frame changes shape on the
   way and the picture inside is not stretched. Only transforms move. */
type Start = { box: DOMRect; isBig: boolean };
let starts = new Map<string, Start>();
let at = 0;

const BIG = ".up-big .up-pic";
const onScreen = (frame: HTMLElement) => {
  const box = frame.getBoundingClientRect();
  return box.width > 0 && box.bottom > 0 && box.top < window.innerHeight && box.right > 0 && box.left < window.innerWidth;
};
const frames = (inside: ParentNode, query = ".up-pic") => [...inside.querySelectorAll<HTMLElement>(`${query}[data-photo]`)].filter(onScreen);

/* before the page changes: a tapped link lets its own photo go, the back button any on screen */
export function takeOff(link: ParentNode = document) {
  at = performance.now();
  starts = new Map(frames(link).map((frame) => [frame.dataset.photo!, { box: frame.getBoundingClientRect(), isBig: frame.matches(BIG) }]));
}

/* when the new page is in place and scrolled to where it should be */
export function land() {
  const from = starts;
  starts = new Map();
  if (!from.size || performance.now() - at > 5000 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const isKnown = (frame: HTMLElement) => from.has(frame.dataset.photo!);
  const frame = frames(document, BIG).find(isKnown) ?? frames(document).find((other) => from.get(other.dataset.photo!)?.isBig);
  if (frame) fly(frame, from.get(frame.dataset.photo!)!.box);
}

const STEPS = 20;
function fly(frame: HTMLElement, start: DOMRect) {
  const box = frame.getBoundingClientRect();
  const pictures = [...frame.querySelectorAll("img")];
  const { naturalWidth, naturalHeight } = pictures[0] ?? {};
  const ratio = naturalWidth && naturalHeight ? naturalWidth / naturalHeight : box.width / box.height;
  /* how wide the picture is drawn to cover a frame of this size */
  const cover = (width: number, height: number) => Math.max(width, height * ratio);
  const x = start.left + start.width / 2 - box.left - box.width / 2;
  const y = start.top + start.height / 2 - box.top - box.height / 2;

  const steps = Array.from({ length: STEPS + 1 }, (_, i) => {
    const left = (1 - i / STEPS) ** 3.4;
    const wide = 1 + (start.width / box.width - 1) * left;
    const high = 1 + (start.height / box.height - 1) * left;
    const zoom = cover(wide * box.width, high * box.height) / cover(box.width, box.height);
    return {
      frame: { transform: `translate(${x * left}px, ${y * left}px) scale(${wide}, ${high})` },
      picture: { transform: `scale(${zoom / wide}, ${zoom / high})` },
    };
  });

  /* it was unwrapped on the page it came from */
  frame.dataset.open = "";
  /* above both pages while they change, see the end of up11.css */
  frame.style.viewTransitionName = "up11-photo";
  const settle = () => (frame.style.viewTransitionName = "");
  frame.animate(steps.map((step) => step.frame), { duration: 560 }).finished.then(settle, settle);
  pictures.forEach((picture) => picture.animate(steps.map((step) => step.picture), { duration: 560 }));
}
