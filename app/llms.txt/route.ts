import { readFileSync } from "node:fs";
import path from "node:path";
import { PRO_OPEN } from "@/lib/config/proState";
import { llmsText } from "@/lib/llms";

// Made once, at build: content/llms.txt, with the lines about MakeMyCV Pro
// following the switch (lib/llms.ts).
export const dynamic = "force-static";

export function GET() {
  const file = readFileSync(path.join(process.cwd(), "content", "llms.txt"), "utf8");
  return new Response(llmsText(file, PRO_OPEN), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
