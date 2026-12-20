import type { Llm } from "./llm.js";
import type { Page } from "./state.js";
import type { BaseCheckpointSaver } from "@langchain/langgraph";

export interface Deps {
  llm: Llm;
  /** Returns null when the page can't/shouldn't be fetched (non-HTML, robots, error). */
  fetchPage(url: string): Promise<Page | null>;
  /** Used only when no URL is supplied. */
  search?(query: string): Promise<{ title: string; url: string; snippet: string }[]>;
  checkpointer?: BaseCheckpointSaver;
  outRoot?: string;
  maxPages?: number;
  maxAttempts?: number;
}
