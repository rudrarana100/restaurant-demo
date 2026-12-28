"use client";

import { useRef } from "react";
import { useTurn } from "./hour";
import { Ride, Street } from "./street";
import { Wash } from "./wash";

/* x, y and size, in three sets that twinkle in turn */
const STARS = [
  [[70, 70, 2.3], [290, 66, 1.5], [140, 84, 2.3], [196, 26, 1.5]],
  [[112, 44, 1.5], [232, 38, 2.3], [262, 86, 1.5], [352, 134, 1.5]],
  [[168, 62, 1.5], [334, 92, 2.3], [52, 120, 1.5]],
];

/* the sky of the hour, the stars, and the sun and moon going round with the clock */
function Sky({ isLively }: { isLively?: boolean }) {
  const turn = useRef<HTMLDivElement>(null);
  useTurn(turn);
  return (
    <>
      <Wash />
      {isLively && (
        <svg className="up-stars" viewBox="0 0 400 400" preserveAspectRatio="xMidYMin slice" aria-hidden>
          {STARS.map((set, i) => (
            <g key={i} className="up-star" style={{ "--i": i } as React.CSSProperties}>
              {set.map(([x, y, r]) => (
                <circle key={x} cx={x} cy={y} r={r} />
              ))}
            </g>
          ))}
        </svg>
      )}
      <div ref={turn} className="up-orbit">
        <svg viewBox="0 0 400 400" aria-hidden>
          <circle className="up-sun" cx="200" cy="64" r="25" />
          <path className="up-moon" d="M208 316a23 23 0 1 0 17 33a21 21 0 0 1-17-33z" />
        </svg>
      </div>
    </>
  );
}

/* the round window in the clock */
export const Window = ({ isLively }: { isLively?: boolean }) => (
  <div className="up-window">
    <Sky isLively={isLively} />
    <Street isLively={isLively} />
    {isLively && <Ride />}
  </div>
);

/* the same street from one side of the screen to the other */
export const Scene = () => (
  <div className="up-scene">
    <Sky isLively />
    <Street isLively isOpen />
    <Ride />
  </div>
);
