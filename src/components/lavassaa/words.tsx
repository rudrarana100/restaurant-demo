/* A heading whose words rise into place. The text is plain in the markup, so it reads the same without motion. */
export function Words({ children }: { children: string }) {
  return children.split(" ").flatMap((word, i) => [
    i > 0 ? " " : "",
    <span key={i} className="word"><span style={{ "--i": i } as React.CSSProperties}>{word}</span></span>,
  ]);
}

/* A quote that lights up word by word as it is scrolled through. */
export function Lit({ children }: { children: string }) {
  const words = children.split(" ");
  return words.flatMap((word, i) => [
    i > 0 ? " " : "",
    <span key={i} className="lit" style={{ "--at": i / words.length } as React.CSSProperties}>{word}</span>,
  ]);
}

/* The restaurant's name, as wide as the column it stands in, letter by letter. */
export function Name({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`name display royal ${className}`}>
      {[..."Lavassaa"].map((letter, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{letter}</span>)}
    </span>
  );
}
