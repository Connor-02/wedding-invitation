import { cn } from "@/lib/utils";

type DecorativeFloralProps = {
  className?: string;
};

export default function DecorativeFloral({ className }: DecorativeFloralProps) {
  return (
    <div className={cn("pointer-events-none mx-auto w-fit", className)}>
      <svg
        width="320"
        height="44"
        viewBox="0 0 320 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Left sweep */}
        <path d="M0 26 Q40 24 72 12 Q88 6 100 22" stroke="#c9942a" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M8 28 Q44 26 72 18 Q84 14 96 24" stroke="rgba(232,184,75,0.35)" strokeWidth="0.9" strokeLinecap="round" fill="none" />
        {/* Right sweep */}
        <path d="M320 26 Q280 24 248 12 Q232 6 220 22" stroke="#c9942a" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M312 28 Q276 26 248 18 Q236 14 224 24" stroke="rgba(232,184,75,0.35)" strokeWidth="0.9" strokeLinecap="round" fill="none" />
        {/* Left flourish dots */}
        <circle cx="18" cy="27" r="2.2" fill="#c9942a" opacity="0.7" />
        <circle cx="38" cy="24" r="1.7" fill="#c9942a" opacity="0.55" />
        <circle cx="58" cy="20" r="1.4" fill="#c9942a" opacity="0.45" />
        {/* Right flourish dots */}
        <circle cx="302" cy="27" r="2.2" fill="#c9942a" opacity="0.7" />
        <circle cx="282" cy="24" r="1.7" fill="#c9942a" opacity="0.55" />
        <circle cx="262" cy="20" r="1.4" fill="#c9942a" opacity="0.45" />
        {/* Centre fleur-de-lis */}
        <path d="M160 4 Q164 14 172 12 Q172 20 164 22 L160 30 L156 22 Q148 20 148 12 Q156 14 160 4 Z" fill="#c9942a" opacity="0.92" />
        <circle cx="160" cy="17" r="3.6" fill="#e8b84b" />
        <circle cx="160" cy="17" r="1.5" fill="#faebc0" />
        {/* Centre side leaves */}
        <path d="M140 22 Q148 18 152 22 Q148 26 140 22 Z" fill="#c9942a" opacity="0.6" />
        <path d="M180 22 Q172 18 168 22 Q172 26 180 22 Z" fill="#c9942a" opacity="0.6" />
        {/* Short centre lines */}
        <line x1="104" y1="22" x2="136" y2="22" stroke="#c9942a" strokeWidth="1.1" opacity="0.7" />
        <line x1="184" y1="22" x2="216" y2="22" stroke="#c9942a" strokeWidth="1.1" opacity="0.7" />
        <circle cx="104" cy="22" r="1.8" fill="#c9942a" opacity="0.7" />
        <circle cx="216" cy="22" r="1.8" fill="#c9942a" opacity="0.7" />
      </svg>
    </div>
  );
}
