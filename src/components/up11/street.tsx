/* The street inside the clock, on a 400 by 400 board that is cut to a circle. Every colour is a
   variable, and tokens.css gives each part of the day its own set. All shapes are flat. */
import data from "../../../data/up11";

const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;
const dot = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/* ---------- goods ---------- */

const GOODS = ["var(--good-a)", "var(--good-b)", "var(--good-c)", "var(--good-d)"];

/* one shelf: packets, tins and bottles in a fixed, uneven rhythm */
function shelf(x: number, y: number, until: number, seed: number) {
  const paths = GOODS.map(() => "");
  for (let i = seed; x < until - 5; i++) {
    const kind = (i * 7 + seed) % 5;
    const colour = (i * 3 + (i >> 2) + seed) % 4;
    if (kind < 2) {
      const [w, h] = kind ? [7, 13] : [9, 10];
      paths[colour] += box(x, y - h, w, h);
      x += w + 1;
    } else if (kind < 4) {
      paths[colour] += `M${x} ${y}v-9q0-2 1.500-3v-4h2v4q1.500 1 1.500 3v9z`;
      x += 6;
    } else {
      paths[colour] += box(x, y - 6, 8, 6) + box(x + 1, y - 12, 6, 5);
      x += 9;
    }
  }
  return paths;
}
const stock = [shelf(116, 234, 262, 1), shelf(116, 254, 262, 4), shelf(116, 274, 262, 2)];

/* strips of small packets, hung from the front edge as every shop here does */
const strips = [88, 97, 106, 268, 277].flatMap((x, s) => range(s % 2 ? 6 : 7).map((i) => ({ x, y: 212 + i * 8, colour: (i + s * 3) % 4 })));
/* everything of one colour is one shape: fewer pieces to colour when the hour changes */
const packets = GOODS.map((_, c) => strips.filter((s) => s.colour === c).map((s) => box(s.x, s.y, 7, 6.5)).join(""));
const FRIDGE = [242, 262, 282, 302];
const bottles = GOODS.map((_, c) => FRIDGE.flatMap((y, r) => range(4).filter((i) => (i + r) % 4 === c).map((i) => `M${+(291 + i * 5.4).toFixed(1)} ${y}v-8q0-1.500 1-2.500v-3h2v3q1 1 1 2.500v8z`)).join(""));

/* ---------- people: feet at 0, about 52 units tall ---------- */

type Look = { skin?: string; hair?: string; top: string; legs: string; dress?: boolean; bun?: boolean; children?: React.ReactNode };
function Person({ skin = "var(--skin)", hair = "var(--hair)", top, legs, dress, bun, children }: Look) {
  return (
    <>
      {dress ? <path fill={top} d="M-6-36Q0-39 6-36L10-7H-10z" /> : <path fill={legs} d="M-6-20h5.500V0H-6zM.500-20H6V0H.500z" />}
      {dress && <path fill={legs} d="M-6-7h4.500V0H-6zM1.500-7H6V0H1.500z" />}
      {!dress && <path fill={top} d="M-7-33q0-4 4-4h6q4 0 4 4v15H-7z" />}
      <path fill={skin} d={`M-2-40h4v5h-4z${dot(0, -45, 5.5)}`} />
      <path fill={hair} d={`M-6-45a6 6 0 0 1 12 0q-3-3.500-6-3t-6 3z${bun ? dot(-5.5, -46, 3) : ""}`} />
      {children}
    </>
  );
}

/* who is at the counter, by part of the day */
const CAST: { part: string; from: "left" | "right"; who: React.ReactNode }[] = [
  {
    part: "morning",
    from: "left",
    who: (
      <>
        <g transform="translate(212 331)">
          <Person top="var(--cloth-a)" legs="var(--cloth-d)">
            <path fill="var(--skin)" d="M-8-33l3.500-1 1 13-3.500.500z" />
            <path fill="var(--good-c)" d="M-15-21h11v13h-11z" />
          </Person>
        </g>
        <g transform="translate(240 331)">
          <Person top="var(--cloth-b)" legs="var(--cloth-d)" dress bun />
        </g>
      </>
    ),
  },
  {
    part: "afternoon",
    from: "right",
    who: (
      <>
        <g transform="translate(206 331) scale(.74)">
          <Person top="var(--cloth-c)" legs="var(--cloth-d)">
            <path fill="var(--skin)" d="M5-34l9-6 1.500 2.500-9 7z" />
            <path fill="var(--good-a)" d={dot(17, -45, 4.5)} />
            <path fill="var(--iron)" d="M16-41h1.500v7H16z" />
          </Person>
        </g>
        <g transform="translate(230 331)">
          <Person top="var(--cloth-a)" legs="var(--cloth-b)" dress bun />
        </g>
      </>
    ),
  },
  {
    part: "evening",
    from: "left",
    who: (
      <>
        <g transform="translate(204 331)">
          <Person top="var(--cloth-b)" legs="var(--cloth-d)" />
        </g>
        <g transform="translate(222 331) scale(.66)">
          <Person top="var(--cloth-c)" legs="var(--cloth-a)" dress />
        </g>
        <g transform="translate(240 331)">
          <Person top="var(--cloth-c)" legs="var(--cloth-d)" dress bun />
        </g>
      </>
    ),
  },
  {
    part: "night",
    from: "right",
    who: (
      <g transform="translate(220 331)">
        <Person top="var(--cloth-c)" legs="var(--cloth-d)">
          <path fill="var(--skin)" d="M6-33l7 7-2 2-7-6z" />
          <path fill="var(--good-c)" d="M10-28h4v6h-4z" />
        </Person>
      </g>
    ),
  },
];

/* ---------- roof ---------- */

const lights = [
  ...range(9).map((i) => ({ t: (i + 0.5) / 9, a: [76, 100], c: [138, 128], b: [200, 98] })),
  ...range(9).map((i) => ({ t: (i + 0.5) / 9, a: [200, 98], c: [262, 128], b: [324, 100] })),
].map(({ t, a, b, c }) => [0, 1].map((k) => +((1 - t) ** 2 * a[k] + 2 * t * (1 - t) * c[k] + t * t * b[k] + (k ? 3 : 0)).toFixed(1)));

const rail = range(22).map((i) => box(74 + i * 11.7, 146, 2, 18)).join("") + box(68, 143, 264, 4);

const parasol = (x: number) => ({
  a: `M${x - 34} 128Q${x - 26} 108 ${x} 104Q${x + 26} 108 ${x + 34} 128z`,
  b: `M${x - 17} 128Q${x - 13} 109 ${x} 104Q${x + 13} 109 ${x + 17} 128z`,
});
const shades = [parasol(134), parasol(260)];

const plant = (x: number) => `M${x} 144q-9-4-10-14q8 2 10 9q0-11 5-16q5 7-1 17q5-6 11-5q-3 9-12 9z`;

/* scallops along the awning */
const awning = (y: number, from: number, n: number, w: number, odd: number) =>
  range(n)
    .filter((i) => i % 2 === odd)
    .map((i) => `M${from + i * w} ${y}h${w}v10a${w / 2} ${w / 2} 0 0 1 ${-w} 0z`)
    .join("");

/* ---------- the drawing ---------- */

/* how far the open street runs on past the board, on both sides */
const FAR = 1400;
/* houses of uneven width and height, going away from the shop */
function houses(from: number, way: 1 | -1) {
  let walls = "";
  let windows = "";
  for (let i = 0, x = from; i < 22; i++) {
    const w = 38 + ((i * 17) % 5) * 9;
    const h = 62 + ((i * 29) % 7) * 17;
    const left = way > 0 ? x : x - w;
    walls += box(left, 322 - h, w, h);
    for (let n = 0; n < 2 + (i % 3); n++) windows += box(left + 8 + (n % 2) * 16, 322 - h + 12 + (n >> 1) * 22, 8, 12);
    x += w * way;
  }
  return [walls, windows];
}
const town = [houses(0, -1), houses(400, 1)];

const Lamp = () => (
  <>
    <path className="up-beam" d="M44 188l-34 134h74L52 188z" />
    <path fill="var(--iron)" d={`${box(24, 184, 3.5, 138)}M24 188q0-12 12-12h16v4H37q-9 0-9 9z`} />
    <path fill="var(--lamp)" d="M42 180h13l3 7H39z" />
  </>
);

/* isLively: with everybody in it. isWide: cut to fill a frame of any shape. isOpen: the street
   goes on past the board, for a whole screen. */
export function Street({ isLively = false, isWide = false, isOpen = false }: { isLively?: boolean; isWide?: boolean; isOpen?: boolean }) {
  return (
    <svg className="up-street" viewBox={isWide ? "20 80 360 270" : "0 0 400 400"} preserveAspectRatio={isWide ? "xMidYMax slice" : undefined} aria-hidden={isLively ? undefined : true} role={isLively ? "img" : undefined} aria-label={isLively ? data.words.drawing : undefined}>
      {isOpen && (
        <>
          <path fill="var(--far)" d={town[0][0] + town[1][0]} />
          <path fill="var(--far-2)" d={town[0][1] + town[1][1]} />
        </>
      )}
      {/* the town behind */}
      <path fill="var(--far)" d="M0 322V214h30v-22h34v30h22v100zM400 322V196h-26v-26h-34v44h-18v108z" />
      <path fill="var(--far-2)" d={box(36, 204, 8, 12) + box(50, 204, 8, 12) + box(350, 184, 8, 12) + box(364, 184, 8, 12) + box(350, 206, 8, 12) + box(382, 214, 8, 12)} />

      {/* the terrace */}
      <path fill="var(--iron)" d={box(75, 98, 3, 48) + box(198.5, 96, 3, 50) + box(322, 98, 3, 48)} />
      <path className="up-wire" d="M76 100Q138 128 200 98Q262 128 324 100" />
      <g className="up-bulbs">
        {/* every third one flickers together: three layers for the phone to move, not eighteen */}
        {range(3).map((set) => (
          <g key={set} className="up-bulb" style={{ "--i": set } as React.CSSProperties}>
            {lights.filter((_, i) => i % 3 === set).map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="2.600" />
            ))}
          </g>
        ))}
      </g>
      <path fill="var(--iron)" d={box(133, 102, 2, 44) + box(259, 102, 2, 44)} />
      {shades.map((s, i) => (
        <g key={i}>
          <path fill="var(--shade-a)" d={s.a} />
          <path fill="var(--shade-b)" d={s.b} />
        </g>
      ))}
      {/* two at a table, one on their own */}
      <g transform="translate(116 158) scale(.62)">
        <Person top="var(--cloth-b)" legs="var(--cloth-d)" dress bun />
      </g>
      <g transform="translate(152 158) scale(.62)">
        <Person top="var(--cloth-c)" legs="var(--cloth-d)" />
      </g>
      <g transform="translate(278 158) scale(.62)">
        <Person top="var(--cloth-a)" legs="var(--cloth-d)" />
      </g>
      <path fill="var(--iron)" d={box(124, 136, 20, 2) + box(250, 136, 20, 2)} />
      <path fill="var(--good-c)" d={box(128, 131, 4, 5) + box(136, 131, 4, 5) + box(257, 131, 4, 5)} />
      <path fill="var(--leaf)" d={plant(84) + plant(196) + plant(308)} />
      <path fill="var(--trim)" d={rail} />
      {isLively && (
        <g className="up-cat">
          <path className="up-tail" d="M221 142q9 4 8 14" />
          <path fill="var(--hair)" d="M204 143q0-9 9-9q8 0 9 9zM199 137l1.500-6 3 2.500h3l3-2.500 1 6q0 4-5.500 4t-6-4z" />
        </g>
      )}

      {/* the front: wall, sign, open shop */}
      <path fill="var(--wall)" d={box(70, 164, 260, 158)} />
      <path fill="var(--wall-2)" d={box(318, 206, 12, 116) + box(70, 206, 12, 116)} />
      <path fill="var(--within)" d={box(82, 206, 236, 116)} />
      <path fill="var(--trim)" d={box(62, 160, 276, 5)} />
      <path fill="var(--sign)" d={box(62, 165, 276, 41)} />
      <path fill="var(--sign-2)" d={box(170, 165, 168, 41)} />
      <text className="up-sign-a" x="73" y="196">
        {data.nameTop}
      </text>
      <text className="up-sign-b" x="180" y="195">
        {data.nameBottom}
      </text>

      {/* shelves */}
      <path fill="var(--plank)" d={range(3).map((i) => box(112, 234 + i * 20, 150, 2.5)).join("")} />
      {GOODS.map((fill, c) => (
        <path key={c} fill={fill} d={stock.map((row) => row[c]).join("")} />
      ))}
      {/* the fridge */}
      <path fill="var(--iron)" d={box(286, 220, 30, 102)} />
      <path fill="var(--cold)" d={box(289, 224, 24, 86)} />
      {bottles.map((d, c) => (
        <path key={c} fill={GOODS[c]} d={d} />
      ))}
      <path fill="var(--iron)" d={FRIDGE.map((y) => box(289, y, 24, 1.5)).join("")} />
      {isLively && (
        <g className="up-fan">
          <path fill="var(--iron)" d={box(177, 210, 2, 7)} />
          <path className="up-blades" fill="var(--iron)" d="M158 217h40l-2 3h-36z" />
        </g>
      )}

      {/* behind the counter */}
      <g transform="translate(158 312) scale(1.080)">
        <Person top="var(--cloth-e)" legs="var(--cloth-d)">
          <g className="up-wave">
            <path fill="var(--cloth-e)" d="M5-35l9-7 2.500 3-9 8.500z" />
            <path fill="var(--skin)" d={dot(16.5, -42.5, 2.6)} />
          </g>
        </Person>
      </g>

      <path fill="var(--counter)" d={box(84, 288, 112, 34)} />
      <path fill="var(--counter-2)" d={box(80, 284, 120, 5) + range(7).map((i) => box(90 + i * 15, 295, 10, 21)).join("")} />
      {/* jars */}
      {range(4).map((i) => (
        <g key={i} transform={`translate(${86 + i * 15} 284)`}>
          <path fill="var(--glass)" d="M0 0v-13q0-3 3-3h6q3 0 3 3V0z" />
          <path fill={GOODS[(i + 1) % 4]} d={range(5).map((n) => dot(2.8 + (n % 3) * 3.2, -2.6 - (n > 2 ? 3.4 : 0) - (i % 2) * 0.6, 1.8)).join("")} />
          <path fill="var(--iron)" d="M1.500-18h9v3h-9z" />
        </g>
      ))}
      {/* the kettle and its steam */}
      <path fill="var(--trim)" d="M178 284v-8q0-5 6-5h3q6 0 6 5v8zM193 279l5-5v3l-4 5zM182 270h7v-2h-7z" />
      {isLively && <path className="up-steam" d="M183 264q-4-5 0-9t0-9M188 262q-4-5 0-9t0-9" />}

      {packets.map((d, c) => (
        <path key={c} fill={GOODS[c]} d={d} />
      ))}
      <path fill="var(--awn-a)" d={awning(202, 70, 20, 13, 0)} />
      <path fill="var(--awn-b)" d={awning(202, 70, 20, 13, 1)} />

      {/* sacks by the door */}
      <path fill="var(--sack)" d="M256 322q-4-14 2-22q-3-4 2-6h12q5 2 2 6q6 8 2 22z" />
      <path fill="var(--good-b)" d="M259 299q7-8 15 0z" />

      {/* pavement and road */}
      <path fill="var(--kerb-a)" d={isOpen ? box(-FAR, 322, 2 * FAR + 400, 9) : box(0, 322, 400, 9)} />
      <path fill="var(--road)" d={isOpen ? box(-FAR, 331, 2 * FAR + 400, 700) : box(0, 331, 400, 69)} />
      <path fill="var(--lane)" d={(isOpen ? range(60).map((i) => i - 26) : range(9)).map((i) => box(8 + i * 48, 366, 24, 3)).join("")} />
      <path className="up-spill" d="M82 322h236l34 34H48z" />

      {/* the lamp */}
      <Lamp />
      {isOpen &&
        [-420, 420, 840].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <Lamp />
          </g>
        ))}

      {isLively && (
        <>
          <g className="up-birds">
            {[
              [0, 0],
              [20, 9],
              [36, -3],
            ].map(([x, y], i) => (
              <path key={i} className="up-bird" style={{ "--i": i } as React.CSSProperties} d={`M${x} ${y}q4-5 7 0q3-5 7 0`} />
            ))}
          </g>
          <g className="up-kite">
            <path fill="var(--sign)" d="M322 58l13-15 13 15-13 17z" />
            <path className="up-string" d="M335 75q-14 26 4 52t-8 60" />
          </g>
          <g className="up-moths">
            {range(3).map((i) => (
              <circle key={i} className="up-moth" style={{ "--i": i } as React.CSSProperties} cx={48 + i * 5} cy={196 + i * 4} r="1.300" />
            ))}
          </g>
          {CAST.map(({ part, from, who }) => (
            <g key={part} className="up-cast" data-for={part} data-from={from}>
              {who}
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

/* A cycle goes by. It is a drawing of its own over the street, so the phone slides one finished
   picture along and never paints the street again for it. */
export const Ride = () => (
  <svg className="up-ride" viewBox="0 0 400 400" aria-hidden>
    <g transform="translate(200 384)">
      <path className="up-frame" d="M-20-10L-8-28H12L20-10M-8-28L0-10H-20M0-10L12-28M10-34h7M-11-31h7" />
      {[-20, 20].map((x) => (
        <g key={x} transform={`translate(${x} -10)`}>
          <g className="up-wheel">
            <circle r="10" />
            <path d="M-10 0h20M0-10v20" />
          </g>
        </g>
      ))}
      <path fill="var(--cloth-d)" d="M-9-32l12 1 4 11-6 9-3-1 4-8-4-5h-9z" />
      <path fill="var(--cloth-a)" d="M-10-31l3-20q1-4 5-4t5 4l1 9 11 6-1 3-13-5-1 9z" />
      <path fill="var(--skin)" d={dot(0, -61, 5.5)} />
      <path fill="var(--hair)" d="M-6-61a6 6 0 0 1 12 0q-3-3.500-6-3t-6 3z" />
      <path fill="var(--good-c)" d={box(-28, -30, 14, 10)} />
    </g>
  </svg>
);
