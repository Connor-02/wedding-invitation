"use client";

import { motion } from "framer-motion";
import PaperCard from "@/components/PaperCard";
import SectionContainer from "@/components/SectionContainer";
import { invitationData } from "@/lib/invitation-data";
import { motionVariants } from "@/lib/utils";

const detailItems = [
  { label: "Date", value: invitationData.weddingDate },
  { label: "Ceremony", value: invitationData.ceremonyTime },
  { label: "Reception", value: invitationData.receptionTime },
  { label: "Dress Code", value: invitationData.dressCode },
  { label: "RSVP By", value: invitationData.rsvpDeadline },
];

export default function EventDetails() {
  return (
    <SectionContainer id="details">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={motionVariants.staggerChildren}
        className="grid gap-4"
      >
        <motion.div variants={motionVariants.fadeUp}>
          <PaperCard>
            <h2 className="gold-shimmer text-center font-[var(--font-display)] text-3xl sm:text-4xl">
              Event Details
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {detailItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[rgba(201,148,42,0.32)] bg-[rgba(201,148,42,0.07)] px-4 py-4"
                >
                  <p className="font-[var(--font-body)] text-[0.68rem] uppercase tracking-[0.24em] text-[#c9942a]/80">
                    {item.label}
                  </p>
                  <p className="mt-2 font-[var(--font-display)] text-[1.08rem] text-[#f5e4c8]/90">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </PaperCard>
        </motion.div>
      </motion.div>
    </SectionContainer>
  );
}
