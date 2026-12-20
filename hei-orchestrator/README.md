# HEI listing orchestrator (LangGraph.js)

```
START -> scraper -> dataEngineer -> author -> qualityCheck --pass/max retries--> humanReview -> publish -> END
              ^           ^            ^            |
              +-----------+------------+---- blockers route to the EARLIEST stage that owns one
```

| Agent | Job |
|---|---|
| scraper | Resolve official site (Tavily, optional), crawl same-site pages, LLM picks which links to follow (scholarships, tuition, admissions), polite + robots.txt aware |
| dataEngineer | Pages -> structured JSON (zod). Every scholarship needs verbatim evidence that is checked against the page text; ungrounded ones are dropped |
| author | Writes headline, summary and a how-to-get-it guide per scholarship. SQL is **compiled** from that JSON (`src/db/sqlBuilder.ts`), not free-written by the model |
| qualityCheck | Deterministic checks (grounding, SQL allow-list, counts match) then an LLM judge for faithfulness. Blockers loop back with feedback, max 3 attempts |
| humanReview | `interrupt()` before anything is published. `--auto` approves only QC-passed results |

## Setup
```
npm i && cp .env.example .env     # set LLM_MODEL + the matching API key
npm run run:school -- "Ateneo de Manila University" --url https://www.ateneo.edu
npm run run:school -- "Some College" --type private --auto   # needs TAVILY_API_KEY if no --url
npm run batch -- schools.csv --type private --limit 10        # CHED-style CSV; try 10 first
npm run batch -- schools.csv --region 01 --resume             # one region; skip schools already in out/
npm run batch -- schools.txt                                  # or "Name | https://site" per line
npm test                                                      # offline, fake LLM + fake site
```
Output goes to `out/<slug>/` (`upsert.sql`, `listing.json`, `extracted.json`, `qc.json`, `sources.json`).
Apply manually: `npx wrangler d1 execute <DB> --remote --file out/<slug>/upsert.sql`, or set `APPLY_TO_D1=1` + `D1_DATABASE`.

## Before first real use
1. Replace `src/db/schema.sql` with your real D1 schema and adjust `buildSql` + `ALLOWED_TABLES` to match.
2. CSV columns used: REGION, INSTITUTION NAME, INSTITUTION TYPE, PROVINCE, MUNICIPALITY/CITY, WEBSITE ADDRESS, FAX/TELEPHONE NO. Name/region/province/city/phone from the CSV override what the model extracts. Blank or dead websites fall back to search. Schools that fail QC land in `out/_needs-review/`; progress is in `out/batch-summary.json`.
3. JS-only school sites return empty text. Swap `fetchPage` (same signature) for a Playwright version.
4. Scholarships that vanish from a school's site are soft-deleted (`is_active = 0`), never hard-deleted.
