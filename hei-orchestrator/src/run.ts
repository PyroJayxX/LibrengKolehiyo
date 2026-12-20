import "dotenv/config";
import { Command } from "@langchain/langgraph";
import { buildGraph, type ReviewDecision } from "./graph.js";
import { createLlm } from "./llm.js";
import { fetchPage, searchWeb } from "./tools/web.js";
import { slugify } from "./db/sqlBuilder.js";
import type { Deps } from "./deps.js";
import type { QcReport } from "./schemas.js";

export interface ReviewPayload { school: string; qc?: QcReport; listing: unknown; sql?: string }
export interface RunOptions {
  /** Called when the graph pauses for approval. Default (auto): approve only if QC passed. */
  review?: (p: ReviewPayload) => Promise<ReviewDecision>;
  /** Called with each log line the moment an agent finishes. Default: print to the terminal. */
  progress?: (line: string) => void;
  deps?: Partial<Deps>;
}

export const defaultDeps = (): Deps => ({ llm: createLlm(), fetchPage, search: searchWeb });

export async function runSchool(
  input: { name: string; url?: string; type?: "public" | "private"; meta?: { region?: string; province?: string; city?: string; phone?: string } },
  opts: RunOptions = {},
) {
  const deps = { ...defaultDeps(), ...opts.deps };
  const progress = opts.progress ?? ((l: string) => console.log(`   ${l}`));
  const graph = buildGraph(deps);
  const cfg = { configurable: { thread_id: `${slugify(input.name)}-${Date.now()}` } };

  // Streams one update per finished agent; returns the approval request if the graph paused.
  const drain = async (stream: AsyncIterable<any>): Promise<ReviewPayload | undefined> => {
    let paused: ReviewPayload | undefined;
    for await (const chunk of stream) {
      for (const [node, update] of Object.entries<any>(chunk)) {
        if (node === "__interrupt__") paused = update[0].value as ReviewPayload;
        else for (const line of update?.log ?? []) progress(line);
      }
    }
    return paused;
  };

  let paused = await drain(
    await graph.stream({ schoolName: input.name, schoolUrl: input.url, typeHint: input.type, meta: input.meta }, { ...cfg, streamMode: "updates" }),
  );
  while (paused) {
    const decision = opts.review ? await opts.review(paused) : { approve: paused.qc?.verdict === "pass", note: "auto" };
    paused = await drain(await graph.stream(new Command({ resume: decision }), { ...cfg, streamMode: "updates" }));
  }
  return (await graph.getState(cfg)).values as any;
}
