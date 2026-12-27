/* a heading whose words come up one after another from behind their line */
export function Rise({ children, isNow }: { children: string; isNow?: boolean }) {
  return (
    <span className="up-rise" data-show={isNow ? undefined : ""} data-now-in={isNow ? "" : undefined}>
      {children.split(" ").map((word, i) => (
        <span key={i}>
          <span style={{ "--i": i } as React.CSSProperties}>{word}</span>{" "}
        </span>
      ))}
    </span>
  );
}
