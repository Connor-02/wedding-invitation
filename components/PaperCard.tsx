import { cn } from "@/lib/utils";

type PaperCardProps = {
  className?: string;
  children: React.ReactNode;
};

export default function PaperCard({ className, children }: PaperCardProps) {
  return (
    <div
      className={cn(
        "paper-grain relative rounded-[28px] border border-[rgba(201,148,42,0.46)] bg-[linear-gradient(165deg,rgba(44,9,20,0.96),rgba(18,3,12,0.99))] p-6 sm:p-8",
        "shadow-[0_32px_80px_rgba(0,0,0,0.82),0_10px_28px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(232,184,75,0.13),0_0_0_1px_rgba(201,148,42,0.16)]",
        className,
      )}
    >
      {/* Top inner gold highlight line */}
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(232,184,75,0.42)] to-transparent" />
      {/* Corner accent dots */}
      <div className="pointer-events-none absolute left-4 top-4 h-2 w-2 rounded-full bg-[#c9942a] opacity-60" />
      <div className="pointer-events-none absolute right-4 top-4 h-2 w-2 rounded-full bg-[#c9942a] opacity-60" />
      <div className="pointer-events-none absolute bottom-4 left-4 h-2 w-2 rounded-full bg-[#c9942a] opacity-40" />
      <div className="pointer-events-none absolute bottom-4 right-4 h-2 w-2 rounded-full bg-[#c9942a] opacity-40" />
      <div className="relative">{children}</div>
    </div>
  );
}
