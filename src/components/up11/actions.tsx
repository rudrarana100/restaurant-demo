"use client";

import Link from "next/link";
import { Button } from "@astryxdesign/core/Button";
import data from "../../../data/up11";
import { CALL, DIRECTIONS } from "./links";

/* the two things a visitor comes to do; every page builds its buttons from these */
export const CallButton = () => <Button variant="primary" label={data.words.call} aria-label={`${data.words.call} ${data.phone}`} href={CALL} />;

export const DirectionsButton = ({ variant = "secondary" }: { variant?: "primary" | "secondary" }) => (
  <Button variant={variant} label={data.words.directions} href={DIRECTIONS} target="_blank" rel="noopener noreferrer" />
);

export const PageButton = ({ href, label }: { href: string; label: string }) => <Button as={Link} variant="primary" label={label} href={href} />;

export function Actions() {
  return (
    <div className="up-actions">
      <CallButton />
      <DirectionsButton />
    </div>
  );
}
