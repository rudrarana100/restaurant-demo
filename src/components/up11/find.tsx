"use client";

import { useRef, useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import data from "../../../data/up11";
import { DirectionsButton } from "./actions";
import { MAP } from "./links";

const { words } = data;

/* A page opened over plain http has no clipboard, only the old command that copies what is selected.
   It would put the line break into the text, so the text is handed over here. */
function copySelected(element: HTMLElement, text: string) {
  const handOver = (event: ClipboardEvent) => {
    event.clipboardData?.setData("text/plain", text);
    event.preventDefault();
  };
  window.getSelection()?.selectAllChildren(element);
  document.addEventListener("copy", handOver);
  const isDone = document.execCommand("copy");
  document.removeEventListener("copy", handOver);
  return isDone;
}

/* the plus code and a button that copies it */
export function PlusCode() {
  const code = useRef<HTMLHeadingElement>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [short, ...town] = data.plusCode.split(" ");

  async function copy() {
    try {
      await navigator.clipboard.writeText(data.plusCode);
    } catch {
      if (!copySelected(code.current!, data.plusCode)) return;
    }
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  }

  return (
    <>
      <h2 ref={code}>
        {short} <span>{town.join(" ")}</span>
      </h2>
      <p>{data.visit.line}</p>
      <div className="up-actions">
        <Button variant="secondary" label={isCopied ? words.copied : words.copyCode} onClick={copy} />
      </div>
      <span className="up-spoken" role="status">
        {isCopied ? words.copied : ""}
      </span>
    </>
  );
}

/* Google's map loads only when somebody asks for it */
export function MapButton() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" label={words.seeMap} onClick={() => setIsOpen(true)} />
      <Dialog className="up-map" isOpen={isOpen} onOpenChange={setIsOpen} width="min(60rem, 100% - 2rem)" maxHeight="92dvh" padding={0}>
        <DialogHeader title={data.address[0]} onOpenChange={setIsOpen} />
        {isOpen && <iframe src={MAP} title={`${words.seeMap}: ${data.plusCode}`} referrerPolicy="no-referrer-when-downgrade" />}
        <div className="up-actions">
          <DirectionsButton variant="primary" />
        </div>
      </Dialog>
    </>
  );
}
