import readline from "node:readline/promises";
import { runSchool, type ReviewPayload } from "./run.js";

const args = process.argv.slice(2);
const flag = (n: string) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined; };
const name = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"));
if (!name) {
  console.error('Usage: npm run run:school -- "School Name" [--url https://...] [--type private|public] [--auto]');
  process.exit(1);
}
const auto = args.includes("--auto");

async function ask(p: ReviewPayload) {
  console.log("\n=== QC:", p.qc?.verdict, "===");
  for (const i of p.qc?.issues ?? []) console.log(` [${i.severity}] (${i.stage}) ${i.message}`);
  console.log("\n--- SQL preview ---\n" + (p.sql ?? "").slice(0, 3000));
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const a = (await rl.question("\nApprove and write files? [y/N] ")).trim().toLowerCase();
  rl.close();
  return { approve: a === "y" };
}

const result: any = await runSchool(
  { name, url: flag("url"), type: flag("type") as any },
  { review: auto ? undefined : ask },
);
if (process.env.USE_BROWSER === "1") await (await import("./tools/browser.js")).closeBrowser();
console.log(result.status === "approved" ? `\nWritten to ${result.outDir}` : `\nNot published (status: ${result.status}).`);
