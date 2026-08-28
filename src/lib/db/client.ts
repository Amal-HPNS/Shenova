/**
 * Server-only Postgres connection. Never imported from a Client
 * Component — same rule as src/lib/stripe.ts.
 *
 * Uses postgres.js + Drizzle, a small, serverless-friendly pairing
 * that works cleanly with any standard Postgres connection string —
 * including the pooled connection strings that managed providers
 * suited to Vercel (Vercel Postgres/Neon, Supabase, Railway, etc.)
 * hand out. Nothing here is provider-specific; the only required
 * input is DATABASE_URL. See the final report for why this stack was
 * chosen over heavier alternatives.
 *
 * Confirmed compatible with Supabase Postgres: set DATABASE_URL to
 * Supabase's "Transaction" pooler connection string (Supavisor, port
 * 6543) for the deployed app on Vercel — that's the mode Supabase
 * itself recommends for serverless/edge functions, since it hands out
 * many short-lived connections instead of one long-lived one. See
 * drizzle.config.ts for the separate connection used only for running
 * migrations, which transaction-mode pooling doesn't support well.
 *
 * Lazily creates one client per server process (module-level cache),
 * which is the standard pattern for both a long-lived Node server and
 * Vercel's serverless functions.
 */
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

let cachedDb: ReturnType<typeof drizzle<typeof schema>> | null = null;

/** Throws with a clear, actionable message if DATABASE_URL isn't
 * configured — callers (the /api/inquiries route) catch this and
 * return a clean 503 rather than letting a confusing driver error
 * surface, same pattern as getStripeClient() in src/lib/stripe.ts. */
export function getDb() {
  if (cachedDb) return cachedDb;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }

  // `prepare: false` is the documented, required setting for
  // transaction-mode connection poolers — this is exactly Supabase's
  // Supavisor pooler in "Transaction" mode (and PgBouncer-style setups
  // generally): prepared statements aren't supported because
  // consecutive queries from the same client aren't guaranteed to hit
  // the same backend connection. Safe to leave on for a direct
  // connection too, just slightly less efficient, so this one setting
  // works correctly whether DATABASE_URL ends up pooled or direct
  // without this code needing to know which kind was configured.
  const client = postgres(connectionString, { prepare: false });
  cachedDb = drizzle(client, { schema });
  return cachedDb;
}

/** True when DATABASE_URL is present — lets a caller distinguish "not
 * configured yet" (an expected, reportable state during rollout) from
 * an actual connection/query failure once it is. */
export function isDatabaseConfigured(): boolean {
  return !!process.env.DATABASE_URL;
}
