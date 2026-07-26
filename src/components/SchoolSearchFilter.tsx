"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { MapPin, Search } from "lucide-react";
import { REGIONS } from "@/lib/regions";

export default function SchoolSearchFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const region = searchParams.get("region") ?? "";

  // Kept as local state (not read straight from searchParams like region is)
  // so typing feels normal — pushing to the URL on every keystroke would
  // re-render this input from the URL and can knock the cursor out of place.
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  function updateParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      updateParam("q", query || null);
    }, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <div className="mx-auto grid max-w-2xl grid-cols-1 gap-2.5 text-left sm:grid-cols-[1fr_auto] sm:items-end">
      <div>
        <label htmlFor="q" className="mb-1 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-green-dark">
          <Search size={12} /> Search by school name
        </label>
        <input
          id="q"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. Far Eastern University"
          className="w-full rounded-md border-2 border-ink bg-white px-3 py-2.5 text-sm text-ink shadow-[4px_4px_0_0_#f2b705] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="region" className="mb-1 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-green-dark">
          <MapPin size={12} /> Region
        </label>
        <select
          id="region"
          value={region}
          onChange={(e) => updateParam("region", e.target.value || null)}
          className="w-full rounded-md border-2 border-ink bg-white px-3 py-2.5 text-sm text-ink shadow-[4px_4px_0_0_#f2b705] focus:outline-none sm:w-auto"
        >
          <option value="">All regions</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
