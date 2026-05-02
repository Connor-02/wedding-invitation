"use client";

import { motion } from "framer-motion";
import PaperCard from "@/components/PaperCard";
import SectionContainer from "@/components/SectionContainer";
import { invitationData } from "@/lib/invitation-data";
import { motionVariants } from "@/lib/utils";

export default function VenueSection() {
  return (
    <SectionContainer id="venue">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={motionVariants.fadeUp}
      >
        <PaperCard>
          <h2 className="gold-shimmer text-center font-[var(--font-display)] text-3xl sm:text-4xl">
            Venue
          </h2>
          <p className="mt-4 text-center font-[var(--font-display)] text-xl text-[#f5e4c8]/90">
            {invitationData.venueName}
          </p>
          <p className="mt-2 text-center font-[var(--font-body)] text-sm text-[#c9942a]/80">
            {invitationData.venueAddress}
          </p>

          <div className="mt-7 rounded-2xl border border-[rgba(201,148,42,0.3)] bg-[rgba(201,148,42,0.06)] p-5">
            <p className="font-[var(--font-body)] text-sm leading-relaxed text-[#f5e4c8]/80">
              Nestled among cypress gardens and old stone terraces, our venue
              welcomes guests into a romantic Provençal evening with sunset
              vows, candlelit dining, and dancing beneath the stars.
            </p>
            <button
              type="button"
              className="mt-5 w-full rounded-full border border-[rgba(201,148,42,0.55)] bg-[rgba(201,148,42,0.12)] px-5 py-3 font-[var(--font-body)] text-xs uppercase tracking-[0.24em] text-[#e8b84b]/90 transition hover:bg-[rgba(201,148,42,0.22)]"
              aria-label="View map location"
            >
              View Map
            </button>
          </div>
        </PaperCard>
      </motion.div>
    </SectionContainer>
  );
}
