"use client";

import { motion } from "framer-motion";
import { motionVariants } from "@/lib/utils";

const CeremonyIcon = () => (
  <svg width="34" height="40" viewBox="0 0 34 40" fill="none" aria-hidden="true">
    <line x1="17" y1="0" x2="17" y2="6" stroke="#c9942a" strokeWidth="1.4" />
    <line x1="14" y1="3" x2="20" y2="3" stroke="#c9942a" strokeWidth="1.4" />
    <path d="M6,14 L17,7 L28,14" stroke="#c9942a" strokeWidth="1.3" fill="none" />
    <rect x="8" y="14" width="18" height="22" stroke="#c9942a" strokeWidth="1.3" fill="none" />
    <path d="M13,36 L13,28 Q17,23 21,28 L21,36" stroke="#c9942a" strokeWidth="1.1" fill="none" />
    <rect x="14" y="17" width="6" height="5" rx="3" stroke="#c9942a" strokeWidth="1" fill="none" />
  </svg>
);

const CocktailIcon = () => (
  <svg width="36" height="40" viewBox="0 0 36 40" fill="none" aria-hidden="true">
    <path d="M4,4 L14,4 L10,18 L8,18 L8,30" stroke="#c9942a" strokeWidth="1.3" fill="none" />
    <path d="M4,4 L14,18 L10,18" stroke="#c9942a" strokeWidth="0.1" fill="none" />
    <line x1="5" y1="30" x2="14" y2="30" stroke="#c9942a" strokeWidth="1.2" />
    <path d="M32,4 L22,4 L26,18 L28,18 L28,30" stroke="#c9942a" strokeWidth="1.3" fill="none" />
    <line x1="22" y1="30" x2="31" y2="30" stroke="#c9942a" strokeWidth="1.2" />
    <circle cx="9" cy="11" r="0.9" fill="#c9942a" opacity="0.55" />
    <circle cx="11" cy="8" r="0.7" fill="#c9942a" opacity="0.45" />
    <circle cx="27" cy="11" r="0.9" fill="#c9942a" opacity="0.55" />
    <circle cx="25" cy="8" r="0.7" fill="#c9942a" opacity="0.45" />
  </svg>
);

const ReceptionIcon = () => (
  <svg width="36" height="40" viewBox="0 0 36 40" fill="none" aria-hidden="true">
    <circle cx="18" cy="22" r="12" stroke="#c9942a" strokeWidth="1.3" fill="none" />
    <circle cx="18" cy="22" r="8" stroke="#c9942a" strokeWidth="0.8" fill="none" opacity="0.45" />
    <line x1="6" y1="6" x2="6" y2="18" stroke="#c9942a" strokeWidth="1.1" />
    <line x1="4" y1="6" x2="4" y2="14" stroke="#c9942a" strokeWidth="1" />
    <line x1="8" y1="6" x2="8" y2="14" stroke="#c9942a" strokeWidth="1" />
    <path d="M4,14 Q6,17 8,14" stroke="#c9942a" strokeWidth="1" fill="none" />
    <line x1="30" y1="6" x2="30" y2="38" stroke="#c9942a" strokeWidth="1.2" />
    <path d="M30,6 Q34,10 30,18" stroke="#c9942a" strokeWidth="1.1" fill="none" />
  </svg>
);

const DancingIcon = () => (
  <svg width="36" height="40" viewBox="0 0 36 40" fill="none" aria-hidden="true">
    <ellipse cx="10" cy="31" rx="5" ry="3.2" stroke="#c9942a" strokeWidth="1.2" fill="none" transform="rotate(-15 10 31)" />
    <line x1="14.5" y1="29" x2="14.5" y2="12" stroke="#c9942a" strokeWidth="1.2" />
    <ellipse cx="24" cy="34" rx="5" ry="3.2" stroke="#c9942a" strokeWidth="1.2" fill="none" transform="rotate(-15 24 34)" />
    <line x1="28.5" y1="32" x2="28.5" y2="15" stroke="#c9942a" strokeWidth="1.2" />
    <line x1="14.5" y1="12" x2="28.5" y2="15" stroke="#c9942a" strokeWidth="1.5" />
  </svg>
);

const events = [
  { label: "Ceremony",     time: "4:30 PM", icon: <CeremonyIcon />  },
  { label: "Cocktail Hour",time: "5:30 PM", icon: <CocktailIcon />  },
  { label: "Reception",    time: "6:30 PM", icon: <ReceptionIcon /> },
  { label: "Dancing",      time: "9:00 PM", icon: <DancingIcon />   },
];

function SmallOrnament() {
  return (
    <div className="flex items-center justify-center gap-3">
      <div className="h-px w-14 bg-[rgba(201,148,42,0.5)]" />
      <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
        <circle cx="7" cy="5" r="2" fill="#c9942a" />
        <circle cx="1.5" cy="5" r="1.1" fill="#c9942a" opacity="0.45" />
        <circle cx="12.5" cy="5" r="1.1" fill="#c9942a" opacity="0.45" />
      </svg>
      <div className="h-px w-14 bg-[rgba(201,148,42,0.5)]" />
    </div>
  );
}

export default function ScheduleTimeline() {
  return (
    <section id="schedule" className="px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={motionVariants.fadeUp}
          className="text-center"
        >
          <p className="font-[var(--font-display)] text-[0.68rem] uppercase tracking-[0.35em] text-[#c9942a]">
            The Celebration
          </p>
          <div className="mt-3 mb-10">
            <SmallOrnament />
          </div>

          <div className="flex items-start justify-center divide-x divide-[rgba(201,148,42,0.3)]">
            {events.map((event) => (
              <div
                key={event.label}
                className="flex flex-col items-center gap-3 px-4 sm:px-9"
              >
                {event.icon}
                <p className="font-[var(--font-body)] text-[0.55rem] uppercase tracking-[0.2em] text-[#c9942a]/80">
                  {event.label}
                </p>
                <p className="font-[var(--font-body)] text-[0.68rem] text-[#f5e4c8]/60">
                  {event.time}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
