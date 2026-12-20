import { ExtractedSchema } from "../schemas.js";
import type { Deps } from "../deps.js";
import type { S } from "../state.js";
import { buildCorpus, isGrounded } from "../tools/text.js";

const SYSTEM = `You are a data engineer for a Philippine higher-education directory.
Extract structured facts from the scraped pages. Rules:
- Use ONLY what the pages say. Never use prior knowledge. Unknown -> null / empty array, and list it in missingInfo.
- Scholarships are required for PRIVATE institutions. For PUBLIC institutions return an empty scholarships array.
- One entry per distinct scholarship. Keep eligibility, documents and steps as separate short items, in the source's order.
- "evidence" must be a verbatim snippet from the page given in sourceUrl.
- Normalize: Title Case names, "Php"/"₱" amounts kept as written, dates kept as written.
- sourceUrl must be one of the PAGE urls provided.`;

export const dataEngineerNode = (deps: Deps) => async (s: S): Promise<Partial<S>> => {
  const hint = s.feedback.dataEngineer;
  const raw = await deps.llm.generate({
    role: "dataEngineer",
    name: "extracted",
    schema: ExtractedSchema,
    system: SYSTEM,
    user:
      `School: ${s.schoolName}\nOfficial site: ${s.schoolUrl}\n` +
      (s.typeHint ? `Known institution type: ${s.typeHint}\n` : "") +
      (hint ? `\nReviewer feedback on your previous extraction (fix this):\n${hint}\n` : "") +
      buildCorpus(s.pages),
  });

  // Deterministic grounding: re-anchor each scholarship to a page that really contains its evidence.
  const log: string[] = [];
  const seen = new Set<string>();
  const scholarships = raw.scholarships.filter((sc) => {
    const key = sc.name.toLowerCase().trim();
    if (seen.has(key)) return false;
    const declared = s.pages.find((p) => p.url === sc.sourceUrl);
    const home = declared && isGrounded(sc.evidence, declared.text) ? declared : s.pages.find((p) => isGrounded(sc.evidence, p.text));
    if (!home) { log.push(`dataEngineer: dropped ungrounded scholarship "${sc.name}"`); return false; }
    sc.sourceUrl = home.url;
    seen.add(key);
    return true;
  });

  // CSV is authoritative for identity + location, so slugs stay stable and the model can't drift.
  raw.institution.name = s.schoolName;
  const m = s.meta;
  if (m) {
    raw.institution.region = m.region ?? raw.institution.region;
    raw.institution.province = m.province ?? raw.institution.province;
    raw.institution.city = m.city ?? raw.institution.city;
    raw.institution.contactPhone = raw.institution.contactPhone ?? m.phone ?? null;
  }
  if (s.typeHint) raw.institution.type = s.typeHint;
  raw.institution.website ||= s.schoolUrl ?? "";
  log.push(`dataEngineer: ${scholarships.length} scholarships (${raw.institution.type})`);
  return { extracted: { ...raw, scholarships }, log };
};
