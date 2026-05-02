"use client";

import { motion } from "framer-motion";
import { invitationData } from "@/lib/invitation-data";
import { motionVariants } from "@/lib/utils";

const [firstName, secondName] = invitationData.coupleNames.split(" & ");

function WaxSeal() {
  return (
    <svg
      width="88"
      height="88"
      viewBox="0 0 88 88"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <radialGradient id="sgOuter" cx="38%" cy="34%">
          <stop offset="0%" stopColor="#f5d88a" />
          <stop offset="45%" stopColor="#c9942a" />
          <stop offset="100%" stopColor="#6a4008" />
        </radialGradient>
        <radialGradient id="sgInner" cx="42%" cy="36%">
          <stop offset="0%" stopColor="#e8c060" />
          <stop offset="100%" stopColor="#8a5510" />
        </radialGradient>
      </defs>
      <circle cx="44" cy="44" r="42" fill="url(#sgOuter)" />
      <circle cx="44" cy="44" r="36" fill="url(#sgInner)" />
      <circle cx="44" cy="44" r="30" fill="none" stroke="rgba(250,235,192,0.35)" strokeWidth="1.2" />
      <text
        x="44"
        y="40"
        textAnchor="middle"
        fontFamily="Georgia,serif"
        fontSize="13"
        fontWeight="bold"
        fill="#faebc0"
        letterSpacing="2"
      >
        A&amp;S
      </text>
      <path d="M28,50 Q44,58 60,50" stroke="rgba(250,235,192,0.38)" strokeWidth="0.9" fill="none" />
      <circle cx="44" cy="55" r="1.3" fill="rgba(250,235,192,0.5)" />
      <circle cx="38" cy="56.5" r="0.9" fill="rgba(250,235,192,0.32)" />
      <circle cx="50" cy="56.5" r="0.9" fill="rgba(250,235,192,0.32)" />
    </svg>
  );
}

function Branch({ flip }: { flip?: boolean }) {
  return (
    <svg
      height="28"
      viewBox="0 0 220 28"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={{
        width: "100%",
        transform: flip ? "scaleX(-1)" : undefined,
        opacity: 0.72,
      }}
    >
      <path d="M220,14 Q170,13 120,14 Q70,15 0,14" stroke="#c9942a" strokeWidth="0.85" />
      <path d="M190,14 Q194,8 200,5" stroke="#c9942a" strokeWidth="0.7" fill="none" />
      <circle cx="200" cy="5" r="1.8" fill="#c9942a" opacity="0.65" />
      <path d="M190,14 Q186,8 180,6" stroke="#c9942a" strokeWidth="0.7" fill="none" />
      <circle cx="180" cy="6" r="1.5" fill="#c9942a" opacity="0.5" />
      <path d="M158,14 Q163,7 169,4" stroke="#c9942a" strokeWidth="0.7" fill="none" />
      <circle cx="169" cy="4" r="1.8" fill="#c9942a" opacity="0.65" />
      <path d="M158,14 Q153,7 147,5" stroke="#c9942a" strokeWidth="0.7" fill="none" />
      <circle cx="147" cy="5" r="1.5" fill="#c9942a" opacity="0.5" />
      <path d="M124,14 Q129,6 135,3" stroke="#c9942a" strokeWidth="0.7" fill="none" />
      <circle cx="135" cy="3" r="1.8" fill="#c9942a" opacity="0.65" />
      <path d="M124,14 Q118,6 112,4" stroke="#c9942a" strokeWidth="0.7" fill="none" />
      <circle cx="112" cy="4" r="1.5" fill="#c9942a" opacity="0.5" />
      <path d="M88,14 Q93,7 99,4" stroke="#c9942a" strokeWidth="0.7" fill="none" />
      <circle cx="99" cy="4" r="1.8" fill="#c9942a" opacity="0.65" />
      <path d="M88,14 Q82,7 75,5" stroke="#c9942a" strokeWidth="0.7" fill="none" />
      <circle cx="75" cy="5" r="1.5" fill="#c9942a" opacity="0.5" />
      <path d="M50,14 Q54,8 59,5" stroke="#c9942a" strokeWidth="0.7" fill="none" />
      <circle cx="59" cy="5" r="1.5" fill="#c9942a" opacity="0.55" />
      <path d="M50,14 Q45,8 38,6" stroke="#c9942a" strokeWidth="0.7" fill="none" />
      <circle cx="38" cy="6" r="1.8" fill="#c9942a" opacity="0.6" />
      <path d="M16,14 Q18,9 22,6" stroke="#c9942a" strokeWidth="0.65" fill="none" />
      <circle cx="22" cy="6" r="1.4" fill="#c9942a" opacity="0.5" />
    </svg>
  );
}

function OrnamentDivider() {
  return (
    <div className="flex w-full items-center justify-center gap-3">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[rgba(201,148,42,0.6)]" />
      <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden="true">
        <circle cx="11" cy="7" r="2.8" fill="#c9942a" />
        <path d="M0,7 Q3,3 5.5,7 Q3,11 0,7 Z" fill="#c9942a" opacity="0.45" />
        <path d="M22,7 Q19,3 16.5,7 Q19,11 22,7 Z" fill="#c9942a" opacity="0.45" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[rgba(201,148,42,0.6)]" />
    </div>
  );
}

export default function InvitationHero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center text-center">
      {/* Wax seal + horizontal branches */}
      <div className="flex w-full items-center justify-center pt-10 px-6">
        <div className="flex-1 overflow-hidden">
          <Branch flip />
        </div>
        <WaxSeal />
        <div className="flex-1 overflow-hidden">
          <Branch />
        </div>
      </div>

      {/* Main invitation text */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={motionVariants.fadeUp}
        className="mt-10 flex flex-1 w-full max-w-lg flex-col items-center px-6 pb-20"
      >
        <h1 className="gold-shimmer font-[var(--font-script)] text-7xl leading-none sm:text-8xl">
          {firstName}
        </h1>

        <div className="my-3 flex w-52 items-center gap-4">
          <div className="h-px flex-1 bg-[rgba(201,148,42,0.5)]" />
          <span className="font-[var(--font-script)] text-2xl italic text-[#c9942a]">and</span>
          <div className="h-px flex-1 bg-[rgba(201,148,42,0.5)]" />
        </div>

        <h1 className="gold-shimmer font-[var(--font-script)] text-7xl leading-none sm:text-8xl">
          {secondName}
        </h1>

        <p className="mt-7 font-[var(--font-body)] text-[0.57rem] uppercase tracking-[0.38em] text-[#c9942a]/75">
          Invite You to Celebrate Their Wedding
        </p>

        <div className="mt-5 w-64">
          <OrnamentDivider />
        </div>

        {/* Date row */}
        <div className="mt-7 flex items-center">
          <div className="pr-6 text-right">
            <p className="font-[var(--font-body)] text-[0.57rem] uppercase tracking-[0.22em] text-[#c9942a]/70">
              Saturday
            </p>
          </div>
          <div className="border-x border-[rgba(201,148,42,0.42)] px-6 py-1 text-center">
            <p className="font-[var(--font-body)] text-[0.55rem] uppercase tracking-[0.2em] text-[#c9942a]/70">
              September
            </p>
            <p className="font-[var(--font-display)] text-5xl font-light leading-none text-[#f5e4c8]">
              12
            </p>
            <p className="font-[var(--font-body)] text-[0.55rem] tracking-wider text-[#c9942a]/70">
              2026
            </p>
          </div>
          <div className="pl-6 text-left">
            <p className="font-[var(--font-body)] text-[0.57rem] uppercase tracking-[0.22em] text-[#c9942a]/70">
              At 4:30 PM
            </p>
          </div>
        </div>

        {/* Venue */}
        <div className="mt-7 flex flex-col items-center gap-1.5">
          <svg width="11" height="15" viewBox="0 0 11 15" fill="none" aria-hidden="true">
            <path
              d="M5.5 0C3.02 0 1 2.02 1 4.5c0 3.38 4.5 9.5 4.5 9.5s4.5-6.12 4.5-9.5C10 2.02 7.98 0 5.5 0zm0 6.25a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5z"
              fill="#c9942a"
              opacity="0.85"
            />
          </svg>
          <p className="font-[var(--font-body)] text-[0.58rem] uppercase tracking-[0.3em] text-[#c9942a]">
            La Roseraie Estate
          </p>
          <p className="font-[var(--font-body)] text-[0.72rem] text-[#f5e4c8]/60">
            Provence, France
          </p>
        </div>

        {/* RSVP button */}
        <button
          type="button"
          className="mt-9 border border-[rgba(201,148,42,0.65)] px-16 py-3 font-[var(--font-body)] text-[0.6rem] uppercase tracking-[0.45em] text-[#c9942a] transition hover:bg-[rgba(201,148,42,0.1)]"
        >
          RSVP
        </button>
      </motion.div>

      {/* Curved arc divider */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden">
        <svg viewBox="0 0 1200 52" preserveAspectRatio="none" width="100%" height="52">
          <path
            d="M0,50 Q600,6 1200,50"
            stroke="rgba(201,148,42,0.38)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>
    </section>
  );
}
