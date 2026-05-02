"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Props = { isVisible: boolean; onOpened: () => void };

// Start fading this many seconds before video ends
const FADE_BEFORE_END = 0.5; // was 1.5, now 0.5 for a longer visible pause
// Extra delay before fade starts once trigger point is reached
const EXTRA_FADE_DELAY_MS = 1000;
// How long the CSS fade takes (seconds)
const FADE_DURATION = 1.4;

export default function EnvelopeIntro({ isVisible, onOpened }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [fading, setFading] = useState(false);
  const fadedRef = useRef(false);
  const fadeDelayTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    const video = videoRef.current;
    if (!video) return;

    const triggerFade = () => {
      if (fadedRef.current) return;
      fadedRef.current = true;
      fadeDelayTimeoutRef.current = window.setTimeout(() => {
        setFading(true);
        // Fire onOpened early so page content cross-dissolves in while overlay is still fading
        setTimeout(() => {
          localStorage.setItem("invitation-opened-v1", "true");
          onOpened();
        }, 550);
      }, EXTRA_FADE_DELAY_MS);
    };

    const handleTimeUpdate = () => {
      if (!video.duration) return;
      if (video.currentTime >= video.duration - FADE_BEFORE_END) {
        triggerFade();
      }
    };

    // Fallback: also fire on ended in case timeupdate is late
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", triggerFade);
    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", triggerFade);
      if (fadeDelayTimeoutRef.current !== null) {
        window.clearTimeout(fadeDelayTimeoutRef.current);
      }
    };
  }, [isVisible, onOpened]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.section
          key="env-intro"
          initial={{ opacity: 1, filter: "blur(0px)" }}
          animate={{ opacity: fading ? 0 : 1, filter: fading ? "blur(10px)" : "blur(0px)" }}
          transition={{ duration: FADE_DURATION, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            background: "linear-gradient(160deg, #160c10 0%, #0c0408 50%, #060205 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <div className="env-video-wrap">
            <video
              ref={videoRef}
              src="/video-project2.mp4"
              autoPlay
              muted
              playsInline
              className="env-video"
            />
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
