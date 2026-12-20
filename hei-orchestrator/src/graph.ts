import { END, MemorySaver, START, StateGraph, interrupt } from "@langchain/langgraph";
import { mkdir, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";
import { State, type S } from "./state.js";
import type { Deps } from "./deps.js";
import { scraperNode } from "./agents/scraper.js";
import { dataEngineerNode } from "./agents/dataEngineer.js";
import { authorNode } from "./agents/author.js";
import { qcNode, routeAfterQc } from "./agents/qc.js";
import { slugify } from "./db/sqlBuilder.js";

const run = promisify(execFile);

export interface ReviewDecision { approve: boolean; note?: string }

const humanReviewNode = async (s: S): Promise<Partial<S>> => {
  // Pauses the graph. Resume with Command({ resume: { approve, note } }).
  const d = interrupt({ school: s.schoolName, qc: s.qcReport, listing: s.listing, sql: s.sql }) as ReviewDecision;
  return {
    status: d.approve ? "approved" : "rejected",
    log: [`review: ${d.approve ? "approved" : "rejected"}${d.note ? ` (${d.note})` : ""}`],
  };
};

const publishNode = (deps: Deps) => async (s: S): Promise<Partial<S>> => {
  const slug = slugify(s.extracted!.institution.name);
  const dir = path.join(deps.outRoot ?? "out", slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "upsert.sql"), s.sql!);
  await writeFile(path.join(dir, "listing.json"), JSON.stringify(s.listing, null, 2));
  await writeFile(path.join(dir, "extracted.json"), JSON.stringify(s.extracted, null, 2));
  await writeFile(path.join(dir, "qc.json"), JSON.stringify(s.qcReport, null, 2));
  await writeFile(path.join(dir, "sources.json"), JSON.stringify(s.pages.map((p) => p.url), null, 2));

  const log = [`publish: wrote ${dir}`];
  if (process.env.APPLY_TO_D1 === "1" && process.env.D1_DATABASE) {
    await run("npx", ["wrangler", "d1", "execute", process.env.D1_DATABASE, "--remote", "--file", path.join(dir, "upsert.sql")]);
    log.push(`publish: applied to D1 (${process.env.D1_DATABASE})`);
  }
  return { outDir: dir, log };
};

export function buildGraph(deps: Deps) {
  const maxAttempts = deps.maxAttempts ?? 3;
  // Node names must not collide with state keys (pages, extracted, listing, sql, qcReport...).
  return new StateGraph(State)
    .addNode("scraper", scraperNode(deps))
    .addNode("dataEngineer", dataEngineerNode(deps))
    .addNode("author", authorNode(deps))
    .addNode("qualityCheck", qcNode(deps))
    .addNode("humanReview", humanReviewNode)
    .addNode("publish", publishNode(deps))
    .addEdge(START, "scraper")
    .addEdge("scraper", "dataEngineer")
    .addEdge("dataEngineer", "author")
    .addEdge("author", "qualityCheck")
    .addConditionalEdges("qualityCheck", (s) => routeAfterQc(s, maxAttempts), ["scraper", "dataEngineer", "author", "humanReview"])
    .addConditionalEdges("humanReview", (s) => (s.status === "approved" ? "publish" : END), ["publish", END])
    .addEdge("publish", END)
    .compile({ checkpointer: deps.checkpointer ?? new MemorySaver() });
}
