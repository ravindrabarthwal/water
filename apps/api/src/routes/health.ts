import { db, healthCheckTable } from "@water/db";
import { HealthResponseSchema } from "@water/shared";
import { Hono } from "hono";

export const healthRouter = new Hono();

healthRouter.get("/health", async (c) => {
  await db.select().from(healthCheckTable).limit(1);

  const payload = HealthResponseSchema.parse({
    status: "ok",
    db: "connected",
  });

  return c.json(payload, 200);
});
