/* A string of bulbs hung across the page. They come on one after another when it is reached, and
   swing a little, each around its own hook. */
const COUNT = 11;
const bulbs = Array.from({ length: COUNT }, (_, i) => {
  const t = (i + 0.5) / COUNT;
  return { x: Number((1200 * t).toFixed(1)), y: Number((4 + 2 * t * (1 - t) * 150).toFixed(1)) };
});

export const Lights = () => (
  <svg className="up-lights" viewBox="0 0 1200 150" aria-hidden data-show="">
    <path className="up-wire" d="M0 4Q600 154 1200 4" />
    {bulbs.map(({ x, y }, i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <g className="up-lamp" style={{ "--i": i } as React.CSSProperties}>
          <path className="up-cap" d="M-6 0h12v16H-6z" />
          <path className="up-glass" d="M-6 16h12q9 9 9 20a15 15 0 0 1-30 0q0-11 9-20z" />
          <path className="up-lit" d="M-6 16h12q9 9 9 20a15 15 0 0 1-30 0q0-11 9-20z" />
        </g>
      </g>
    ))}
  </svg>
);
