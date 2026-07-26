import Link from "next/link";
import { MapPin, Sparkles } from "lucide-react";
import type { School } from "@/lib/types";
import { formatPassRate } from "@/lib/utils";
import { getSchoolHighlight } from "@/lib/data";
import Badge from "@/components/Badge";

export default function SchoolCard({ school }: { school: School }) {
  const isFree = school.type === "public";
  const highlight = getSchoolHighlight(school.id);
  const tag = isFree ? "Free tuition" : highlight ? `Strong in ${highlight.category}` : null;

  return (
    <Link
      href={`/schools/${school.slug}`}
      className="group flex flex-col gap-2.5 rounded-card border border-paper-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-[4px_4px_0_0_#f2b705]"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-[15.5px] font-extrabold leading-snug text-ink">
          {school.name}
        </h3>
        <Badge tone={school.type === "public" ? "green" : "private"} className="shrink-0">
          {school.type === "public" ? "Public" : "Private"}
        </Badge>
      </div>

      <div className="flex items-center gap-1.5 text-xs text-ink-soft">
        <MapPin size={13} className="shrink-0" />
        {school.city}, {school.province}
      </div>

      {tag && (
        <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-green-light px-2.5 py-1.5 text-xs font-bold text-green-dark">
          <Sparkles size={13} /> {tag}
        </span>
      )}

      {highlight && (
        <div className="mt-1 flex flex-col gap-1 text-xs text-ink-soft">
          <span>
            Strong in: <b className="text-ink">{highlight.category}</b>
            {highlight.boardPassRate !== null && (
              <>
                {" "}
                · Board pass: <b className="text-ink">{formatPassRate(highlight.boardPassRate)}</b>
              </>
            )}
          </span>
        </div>
      )}
    </Link>
  );
}
