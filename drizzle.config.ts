import type { Config } from "drizzle-kit";

/**
 * drizzle-kit config for the `inquiries` schema. Used by:
 *   npm run db:generate  — write a SQL migration from schema.ts changes
 *   npm run db:migrate   — apply pending migrations to DATABASE_URL
 *   npm run db:studio    — local browser UI for inspecting the database
 *
 * Requires a connection string in the environment (.env.local locally,
 * a real env var in Vercel). Never hardcode a connection string here.
 *
 * Connection used: DIRECT_DATABASE_URL if set, else DATABASE_URL.
 *
 * Why two variables: on a pooler-fronted provider (Supabase's Supavisor
 * pooler, PgBouncer-style setups in general), the *app* should run
 * queries through the transaction-mode pooler (see src/lib/db/client.ts
 * — that's DATABASE_URL), but migration tools like drizzle-kit hold a
 * session and use advisory locks while they run, which transaction-mode
 * pooling does not support reliably. Supabase's own docs recommend
 * running migrations over the Direct Connection (or the Session
 * Pooler, on networks without direct/IPv6 access) instead.
 * DIRECT_DATABASE_URL is that connection, used ONLY here — the running
 * app never reads it. If it's unset (e.g. providers without a separate
 * pooler, or local dev against a plain Postgres instance), this falls
 * back to DATABASE_URL and nothing changes from before.
 */
export default {
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DIRECT_DATABASE_URL || process.env.DATABASE_URL || "",
  },
} satisfies Config;
