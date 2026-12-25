"use client";

import { motion } from "motion/react";
import { Grid } from "@astryxdesign/core/Grid";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { openStatus, useMinute } from "@/lib/hours";
import { reveal } from "@/lib/motion";
import { useStore } from "./providers";
import { Reserve } from "./reserve";

const MotionVStack = motion.create(VStack);

export function Footer() {
  const { data, count } = useStore();
  const { hours = [], address = [], phone, reviewUrl, footerTitle, footerNote } = data;
  const canReserve = Boolean(data.whatsapp) && hours.some((h) => h.open && h.lastTable);
  const minute = useMinute();
  const status = minute === null || !hours.length ? null : openStatus(hours, minute);
  const button = "flex min-h-12 items-center self-start border border-hair px-6 text-sm font-semibold text-ink transition-colors hover:border-ink/40";

  return (
    <footer id="visit" className={`scroll-mt-16 border-t border-hair bg-card ${count > 0 ? "pb-24" : ""}`}>
      <MotionVStack className="mx-auto max-w-7xl gap-12 px-4 py-16 sm:px-8 lg:gap-20 lg:py-28" {...reveal}>
        {/* phones read heading, planner, details; wide screens put the planner on the right */}
        <Grid className="grid-cols-1 gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-12">
          {footerTitle && <h2 className="display max-w-[12ch] text-4xl text-ink sm:text-6xl lg:col-span-5">{footerTitle}</h2>}
          {canReserve && (
            <VStack className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
              <Reserve />
            </VStack>
          )}
          <VStack className={`gap-10 border-t border-hair pt-10 lg:border-t-0 lg:pt-0 ${canReserve ? "lg:col-span-5" : "lg:col-span-7 lg:col-start-6 lg:row-start-1"}`}>
            {hours.length > 0 && <VStack className="max-w-sm gap-4">
              <h3 className="display text-lg text-ink">Opening hours</h3>
              <HStack align="center" className="min-h-5 gap-2 text-sm text-ink">
                {status && (
                  <>
                    <span aria-hidden className={`size-2 rounded-full ${status.isOpen ? "bg-brand" : "border border-mute"}`} />
                    {status.label}
                  </>
                )}
              </HStack>
              <dl className="text-sm">
                {hours.map((h) => (
                  <HStack key={h.label} justify="between" className="gap-4 py-1.5">
                    <dt className={status && h.days.includes(status.weekday) ? "text-ink" : "text-mute"}>{h.label}</dt>
                    <dd className="price text-ink">{h.open ? `${h.open} – ${h.close}` : "Closed"}</dd>
                  </HStack>
                ))}
              </dl>
            </VStack>}
            {(address.length > 0 || phone || reviewUrl) && (
              <VStack className="gap-4">
                {address.length > 0 && (
                  <>
                    <h3 className="display text-lg text-ink">Address</h3>
                    <address className="text-sm leading-relaxed text-mute not-italic">
                      {address.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </address>
                  </>
                )}
                {phone && (
                  <a className={`price ${button}`} href={`tel:${phone.replaceAll(" ", "")}`}>
                    Call {phone}
                  </a>
                )}
                {reviewUrl && (
                  <a className={button} target="_blank" rel="noopener noreferrer" href={reviewUrl}>
                    Rate Us on Google ★
                  </a>
                )}
              </VStack>
            )}
          </VStack>
        </Grid>

        <HStack justify="between" wrap="wrap" className="gap-3 border-t border-hair pt-6 text-xs text-mute">
          <span className="display text-sm text-ink">{data.wordmark ?? data.name}</span>
          {footerNote && <span>{footerNote}</span>}
        </HStack>
      </MotionVStack>
    </footer>
  );
}
