import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { count, sql } from "drizzle-orm";

import { db, pool } from "../connection";
import { healthCheckTable } from "../schema";

beforeAll(async () => {
  await migrate(db, {
    migrationsFolder: new URL("../../drizzle", import.meta.url).pathname,
  });
});

afterAll(async () => {
  await pool.end();
});

describe("database connection", () => {
  test("connects to Postgres and queries the health_check table", async () => {
    await db.insert(healthCheckTable).values({});

    const currentDatabaseResult = await db.execute<{ currentDatabase: string }>(
      sql`select current_database() as "currentDatabase"`,
    );
    const currentDatabase = currentDatabaseResult.rows[0]?.currentDatabase;

    const [{ value: tableCount }] = await db
      .select({ value: count() })
      .from(healthCheckTable);

    expect(currentDatabase).toBe("water");
    expect(Number(tableCount)).toBeGreaterThan(0);
  });
});
