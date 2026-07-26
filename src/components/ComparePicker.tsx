"use client";

import { useRouter } from "next/navigation";
import type { School } from "@/lib/types";

export default function ComparePicker({
  schools,
  a,
  b,
}: {
  schools: School[];
  a?: string;
  b?: string;
}) {
  const router = useRouter();

  function update(key: "a" | "b", value: string) {
    const params = new URLSearchParams({ a: a ?? "", b: b ?? "" });
    if (value) params.set(key, value);
    else params.delete(key);
    if (!params.get("a")) params.delete("a");
    if (!params.get("b")) params.delete("b");
    router.push(`/compare?${params.toString()}`);
  }

  return (
    <div className="grid gap-3 rounded-[18px] border-2 border-ink bg-white p-4 shadow-[6px_6px_0_0_#f2b705] sm:grid-cols-2 sm:p-5">
      <div className="flex flex-col gap-1">
        <label htmlFor="school-a" className="text-xs font-semibold text-ink-soft">
          School A
        </label>
        <select
          id="school-a"
          value={a ?? ""}
          onChange={(e) => update("a", e.target.value)}
          className="rounded-md border border-paper-line bg-white px-3 py-2 text-sm text-ink focus:border-green focus:outline-none"
        >
          <option value="">Select a school</option>
          {schools.map((s) => (
            <option key={s.slug} value={s.slug} disabled={s.slug === b}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="school-b" className="text-xs font-semibold text-ink-soft">
          School B
        </label>
        <select
          id="school-b"
          value={b ?? ""}
          onChange={(e) => update("b", e.target.value)}
          className="rounded-md border border-paper-line bg-white px-3 py-2 text-sm text-ink focus:border-green focus:outline-none"
        >
          <option value="">Select a school</option>
          {schools.map((s) => (
            <option key={s.slug} value={s.slug} disabled={s.slug === a}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
