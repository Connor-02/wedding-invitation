import { cn } from "@/lib/utils";

type SectionContainerProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export default function SectionContainer({
  id,
  className,
  children,
}: SectionContainerProps) {
  return (
    <section id={id} className={cn("px-5 py-8 sm:px-7 sm:py-12", className)}>
      <div className="mx-auto w-full max-w-3xl">{children}</div>
    </section>
  );
}
