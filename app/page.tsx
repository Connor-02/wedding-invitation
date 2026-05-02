"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import EnvelopeIntro from "@/components/EnvelopeIntro";
import LuxuryBackgroundLayer from "@/components/LuxuryBackgroundLayer";
import { motionVariants } from "@/lib/utils";

export default function Home() {
  const [hasOpened, setHasOpened] = useState<boolean | null>(null);

  useEffect(() => {
    setHasOpened(localStorage.getItem("invitation-opened-v1") === "true");
  }, []);

  const handleOpened = () => {
    setHasOpened(true);
  };

  if (hasOpened === null) {
    return <div className="min-h-screen" aria-hidden="true" />;
  }

  return (
    <div className="relative min-h-screen overflow-x-clip pb-8">
      <EnvelopeIntro isVisible={!hasOpened} onOpened={handleOpened} />

      <motion.main
        initial="hidden"
        animate={hasOpened ? "visible" : "hidden"}
        variants={motionVariants.softReveal}
        className="relative z-10"
      >
        <LuxuryBackgroundLayer />
      </motion.main>
    </div>
  );
}
