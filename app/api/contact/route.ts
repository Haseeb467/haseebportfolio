import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { parseEnv } from "node:util";
import { submit } from "@/lib/contact.mjs";

export const runtime = "nodejs";
export async function POST(request: Request) {
  let config: Record<string, string | undefined> = process.env;
  // The existing Windows setup keeps Gmail credentials outside both projects.
  if (!config.GMAIL_USER && !config.GMAIL_APP_PASSWORD) {
    try {
      config = parseEnv(await readFile(join(homedir(), ".config", "haseeb-portfolio", ".env"), "utf8"));
    } catch {
      config = {};
    }
  }
  const client =
    process.env.VERCEL || process.env.TRUST_PROXY === "1"
      ? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      : null;
  return submit(request, config, client || "local");
}
