/* drops onto the address, lands, and settles */
export const Pin = () => (
  <svg className="up-pin" viewBox="0 0 48 64" aria-hidden data-show="">
    <path className="up-pin-shade" d="M10 60a14 3.500 0 1 0 28 0a14 3.500 0 1 0-28 0z" />
    <g className="up-pin-body">
      <path fill="var(--red)" d="M24 58Q4 36 4 22a20 20 0 0 1 40 0q0 14-20 36z" />
      <circle cx="24" cy="22" r="8" fill="var(--amber)" />
    </g>
  </svg>
);
