"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PaperCard from "@/components/PaperCard";
import SectionContainer from "@/components/SectionContainer";
import { motionVariants } from "@/lib/utils";

type FormState = {
  fullName: string;
  attending: "yes" | "no";
  guests: string;
  dietary: string;
  message: string;
};

const defaultState: FormState = {
  fullName: "",
  attending: "yes",
  guests: "1",
  dietary: "",
  message: "",
};

export default function RSVPSection() {
  const [formState, setFormState] = useState<FormState>(defaultState);
  const [submitted, setSubmitted] = useState(false);

  const handleInput = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setFormState(defaultState);
  };

  return (
    <SectionContainer id="rsvp" className="pb-14 sm:pb-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={motionVariants.fadeUp}
      >
        <PaperCard className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(201,148,42,0.12),transparent_42%)]" />
          <div className="relative">
            <h2 className="gold-shimmer text-center font-[var(--font-display)] text-3xl sm:text-4xl">
              RSVP
            </h2>
            <p className="mt-3 text-center font-[var(--font-body)] text-sm text-[#f5e4c8]/75">
              Kindly reply with your details by August 20, 2026.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <label className="block">
                <span className="mb-1.5 block font-[var(--font-body)] text-xs uppercase tracking-[0.2em] text-[#c9942a]/80">
                  Full Name
                </span>
                <input
                  required
                  name="fullName"
                  value={formState.fullName}
                  onChange={handleInput}
                  className="w-full rounded-xl border border-[rgba(201,148,42,0.42)] bg-[rgba(255,255,255,0.05)] px-4 py-3 font-[var(--font-body)] text-sm text-[#f5e4c8] outline-none transition focus:border-[#c9942a] focus:ring-2 focus:ring-[rgba(201,148,42,0.25)] placeholder:text-[#f5e4c8]/30"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-[var(--font-body)] text-xs uppercase tracking-[0.2em] text-[#c9942a]/80">
                  Attending
                </span>
                <select
                  name="attending"
                  value={formState.attending}
                  onChange={handleInput}
                  className="w-full rounded-xl border border-[rgba(201,148,42,0.42)] bg-[rgba(61,15,30,0.92)] px-4 py-3 font-[var(--font-body)] text-sm text-[#f5e4c8] outline-none transition focus:border-[#c9942a] focus:ring-2 focus:ring-[rgba(201,148,42,0.25)]"
                >
                  <option value="yes">Joyfully Accepts</option>
                  <option value="no">Regretfully Declines</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block font-[var(--font-body)] text-xs uppercase tracking-[0.2em] text-[#c9942a]/80">
                  Number of Guests
                </span>
                <input
                  name="guests"
                  value={formState.guests}
                  onChange={handleInput}
                  min={1}
                  max={8}
                  type="number"
                  className="w-full rounded-xl border border-[rgba(201,148,42,0.42)] bg-[rgba(255,255,255,0.05)] px-4 py-3 font-[var(--font-body)] text-sm text-[#f5e4c8] outline-none transition focus:border-[#c9942a] focus:ring-2 focus:ring-[rgba(201,148,42,0.25)]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-[var(--font-body)] text-xs uppercase tracking-[0.2em] text-[#c9942a]/80">
                  Dietary Requirements
                </span>
                <input
                  name="dietary"
                  value={formState.dietary}
                  onChange={handleInput}
                  className="w-full rounded-xl border border-[rgba(201,148,42,0.42)] bg-[rgba(255,255,255,0.05)] px-4 py-3 font-[var(--font-body)] text-sm text-[#f5e4c8] outline-none transition focus:border-[#c9942a] focus:ring-2 focus:ring-[rgba(201,148,42,0.25)]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-[var(--font-body)] text-xs uppercase tracking-[0.2em] text-[#c9942a]/80">
                  Message to the Couple
                </span>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleInput}
                  rows={4}
                  className="w-full resize-none rounded-xl border border-[rgba(201,148,42,0.42)] bg-[rgba(255,255,255,0.05)] px-4 py-3 font-[var(--font-body)] text-sm text-[#f5e4c8] outline-none transition focus:border-[#c9942a] focus:ring-2 focus:ring-[rgba(201,148,42,0.25)]"
                />
              </label>

              <button
                type="submit"
                className="mt-2 w-full rounded-full border border-[#c9942a] bg-[linear-gradient(145deg,#a07020,#c9942a,#e8b84b)] px-5 py-3 font-[var(--font-body)] text-xs uppercase tracking-[0.24em] text-[#1a0800] transition hover:brightness-110"
              >
                Send RSVP
              </button>
            </form>

            {submitted && (
              <p className="mt-5 rounded-xl border border-[rgba(201,148,42,0.42)] bg-[rgba(201,148,42,0.1)] px-4 py-3 text-center font-[var(--font-body)] text-sm text-[#e8b84b]">
                Thank you. Your RSVP has been recorded with love.
              </p>
            )}
          </div>
        </PaperCard>
      </motion.div>
    </SectionContainer>
  );
}
