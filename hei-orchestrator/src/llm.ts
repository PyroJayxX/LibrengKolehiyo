import { initChatModel } from "langchain";
import type { z } from "zod";

export type Role = "scraper" | "dataEngineer" | "author" | "qc";

/** The only LLM surface the agents use. Swap it in tests or to change provider behavior. */
export interface Llm {
  generate<T>(args: {
    role: Role;
    name: string; // schema name, also used by test doubles
    schema: z.ZodType<T>;
    system: string;
    user: string;
  }): Promise<T>;
}

/** Provider-agnostic via LangChain's initChatModel ("provider:model"). */
export function createLlm(): Llm {
  const cache = new Map<string, any>();
  return {
    async generate<T>({ role, name, schema, system, user }: Parameters<Llm["generate"]>[0] & { schema: z.ZodType<T> }): Promise<T> {
      const spec =
        process.env[`LLM_${role.toUpperCase()}`] || process.env.LLM_MODEL || "anthropic:claude-sonnet-5-5";
      let model = cache.get(spec);
      if (!model) {
        model = await initChatModel(spec);
        cache.set(spec, model);
      }
      const structured = model.withStructuredOutput(schema as any, { name });
      const messages = [
        { role: "system", content: system },
        { role: "user", content: user },
      ];
      try {
        return (await structured.invoke(messages)) as T;
      } catch (err) {
        // one retry: structured output occasionally fails validation
        return (await structured.invoke(messages)) as T;
      }
    },
  };
}
