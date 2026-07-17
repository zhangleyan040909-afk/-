import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

export function getDb() {
  if (!env.DB) {
    throw new Error(
      "Cloudflare D1 binding `DB` is unavailable. Set the `d1` field in .openai/hosting.json to `DB` or let your control plane inject the real binding values before using the database."
    );
  }

  // The concrete D1 binding is injected by the Workers runtime. Keeping the
  // ambient boundary unknown avoids leaking platform globals into the app,
  // while the driver parameter still validates the value at this boundary.
  return drizzle(env.DB as Parameters<typeof drizzle>[0], { schema });
}
