"use client";

import { motion } from "framer-motion";
import { motionVariants } from "@/lib/utils";

type FooterSectionProps = {
  onReplayOpening: () => void;
};

function SmallOrnament() {
  return (
    <div className="flex items-center justify-center gap-3 mt-4">
      <div className="h-px w-10 bg-[rgba(201,148,42,0.42)]" />
      <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
        <circle cx="7" cy="5" r="2" fill="#c9942a" opacity="0.6" />
        <circle cx="1.5" cy="5" r="1.1" fill="#c9942a" opacity="0.32" />
        <circle cx="12.5" cy="5" r="1.1" fill="#c9942a" opacity="0.32" />
      </svg>
      <div className="h-px w-10 bg-[rgba(201,148,42,0.42)]" />
    </div>
  );
}

export default function FooterSection({ onReplayOpening }: FooterSectionProps) {
  return (
    <section className="px-6 py-14 pb-20 text-center">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={motionVariants.fadeUp}
      >
        <div className="flex items-center justify-center gap-3">
          <span
            className="font-[var(--font-display)] text-4xl leading-none text-[#c9942a]/58"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <p className="font-[var(--font-body)] text-[0.56rem] uppercase tracking-[0.42em] text-[#c9942a]/72">
            We Can&rsquo;t Wait to Celebrate With You
          </p>
          <span
            className="font-[var(--font-display)] text-4xl leading-none text-[#c9942a]/58"
            aria-hidden="true"
          >
            &rdquo;
          </span>
        </div>
        <SmallOrnament />
        <button
          type="button"
          onClick={onReplayOpening}
          className="mt-10 font-[var(--font-body)] text-[0.54rem] uppercase tracking-[0.3em] text-[#c9942a]/45 transition hover:text-[#c9942a]"
        >
          Replay Opening
        </button>
      </motion.div>
    </section>
  );
}
