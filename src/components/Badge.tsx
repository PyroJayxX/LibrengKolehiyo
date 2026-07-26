import { cn } from "@/lib/utils";

type BadgeTone = "green" | "sun" | "neutral" | "private" | "route";

const TONE_CLASSES: Record<BadgeTone, string> = {
  green: "bg-green-light text-green-dark",
  sun: "bg-sun-light text-ink",
  neutral: "bg-paper-dim text-ink-soft",
  private: "bg-private text-private-ink",
  route: "bg-route-light text-route",
};

export default function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
