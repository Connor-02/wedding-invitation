"use client";

import { motion } from "framer-motion";
import { invitationData } from "@/lib/invitation-data";
import { motionVariants } from "@/lib/utils";

function SmallOrnament({ align = "left" }: { align?: "left" | "center" }) {
  return (
    <div
      className={`flex items-center gap-2 ${align === "center" ? "justify-center" : ""}`}
    >
      <div className="h-px w-8 bg-[rgba(201,148,42,0.5)]" />
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
        <circle cx="5" cy="5" r="2" fill="#c9942a" />
        <circle cx="1" cy="5" r="0.9" fill="#c9942a" opacity="0.45" />
        <circle cx="9" cy="5" r="0.9" fill="#c9942a" opacity="0.45" />
      </svg>
      <div className="h-px w-8 bg-[rgba(201,148,42,0.5)]" />
    </div>
  );
}

export default function WelcomeSection() {
  return (
    <section id="story" className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={motionVariants.fadeUp}
        >
          <div className="flex flex-col items-center gap-10 sm:flex-row sm:items-start sm:gap-14">
            {/* Left: heading + text */}
            <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
              <p className="font-[var(--font-display)] text-[0.68rem] uppercase tracking-[0.35em] text-[#c9942a]">
                Our Story
              </p>
              <div className="mt-2.5">
                <SmallOrnament />
              </div>
              <p className="mx-auto mt-5 max-w-xs font-[var(--font-body)] text-[0.85rem] leading-relaxed text-[#f5e4c8]/68 sm:mx-0">
                {invitationData.welcomeMessage}
              </p>
              <button
                type="button"
                className="mt-5 flex items-center gap-1 font-[var(--font-body)] text-[0.57rem] uppercase tracking-[0.28em] text-[#c9942a] transition hover:opacity-70"
              >
                Read Our Story <span className="text-sm leading-none">&#8250;</span>
              </button>
            </div>

            {/* Right: gold-framed photo placeholder */}
            <div className="w-full flex-shrink-0 sm:w-60">
              <div className="relative border border-[rgba(201,148,42,0.52)] p-1">
                {/* Corner ornaments */}
                <div className="absolute -left-1 -top-1 h-4 w-4 border-l-2 border-t-2 border-[#c9942a]" />
                <div className="absolute -right-1 -top-1 h-4 w-4 border-r-2 border-t-2 border-[#c9942a]" />
                <div className="absolute -bottom-1 -left-1 h-4 w-4 border-b-2 border-l-2 border-[#c9942a]" />
                <div className="absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-[#c9942a]" />
                <div className="aspect-[3/4] bg-[rgba(30,8,16,0.65)] flex items-center justify-center">
                  <p className="font-[var(--font-body)] text-[0.48rem] uppercase tracking-[0.2em] text-[#c9942a]/38">
                    Photo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
