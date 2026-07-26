import { cn } from "@/lib/utils";

type AdSlotVariant = "banner" | "sidebar" | "in-feed";

// Heights approximate real ad shapes so the layout doesn't shift once a real
// ad network replaces these placeholders: banner scales from a mobile banner
// (320x50) up to a leaderboard (728x90); sidebar is capped and centered at
// medium-rectangle size (300x250) instead of stretching full-width, since a
// wide-but-short box doesn't match any real ad shape or have real demand
// behind it. in-feed uses min-height rather than a fixed height because
// native/"Fluid" in-feed units size themselves to their content (headline +
// image + CTA), commonly 250px+ — a hard cap would clip the real ad.
const VARIANT_CLASSES: Record<AdSlotVariant, string> = {
  banner: "h-[50px] w-full sm:h-[90px]",
  sidebar: "mx-auto h-[250px] w-full max-w-[300px]",
  "in-feed": "min-h-[300px] w-full",
};

/**
 * Placeholder ad container — no AdSense script wired up yet. Swap the inner
 * content for an <ins class="adsbygoogle"> unit once the site has enough
 * content to pass AdSense review.
 */
export default function AdSlot({
  variant = "banner",
  className,
  label = "Advertisement",
}: {
  variant?: AdSlotVariant;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-card border-2 border-dashed border-paper-line bg-paper-dim/60 text-xs font-medium tracking-wide text-ink-soft/70 uppercase",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {label}
    </div>
  );
}
