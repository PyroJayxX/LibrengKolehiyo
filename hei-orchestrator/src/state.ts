import { Annotation } from "@langchain/langgraph";
import type { Extracted, Listing, QcReport, Stage } from "./schemas.js";

export interface Page {
  url: string;
  title: string;
  text: string;
  links: { url: string; text: string }[];
}

export type Feedback = Partial<Record<Stage, string>>;

const last = <T>(def: () => T) => Annotation<T>({ reducer: (_a, b) => b, default: def });

export const State = Annotation.Root({
  // input
  schoolName: Annotation<string>(),
  schoolUrl: Annotation<string | undefined>(),
  typeHint: Annotation<"public" | "private" | undefined>(),
  /** Authoritative fields from your CSV; override whatever the model extracts. */
  meta: Annotation<{ region?: string; province?: string; city?: string; phone?: string } | undefined>(),

  // agent outputs
  pages: Annotation<Page[]>({
    reducer: (a, b) => {
      const m = new Map(a.map((p) => [p.url, p]));
      for (const p of b) m.set(p.url, p);
      return [...m.values()];
    },
    default: () => [],
  }),
  extracted: Annotation<Extracted | undefined>(),
  listing: Annotation<Listing | undefined>(),
  sql: Annotation<string | undefined>(),
  qcReport: Annotation<QcReport | undefined>(),

  // control
  feedback: last<Feedback>(() => ({})),
  attempts: last<number>(() => 0),
  status: last<"running" | "approved" | "rejected">(() => "running"),
  outDir: Annotation<string | undefined>(),
  log: Annotation<string[]>({ reducer: (a, b) => a.concat(b), default: () => [] }),
});

export type S = typeof State.State;
