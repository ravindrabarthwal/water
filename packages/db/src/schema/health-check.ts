import { pgTable, serial, timestamp } from "drizzle-orm/pg-core";

export const healthCheckTable = pgTable("health_check", {
  id: serial("id").primaryKey(),
  checkedAt: timestamp("checked_at", { mode: "date", withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type HealthCheck = typeof healthCheckTable.$inferSelect;
export type NewHealthCheck = typeof healthCheckTable.$inferInsert;
