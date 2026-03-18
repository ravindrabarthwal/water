import { describe, expect, test } from "bun:test";
import { HealthResponseSchema } from "@water/shared";

import { app } from "../app";

describe("GET /health", () => {
  test("returns ok status with db connectivity details", async () => {
    const response = await app.request("/health");
    const payload = HealthResponseSchema.parse(await response.json());

    expect(response.status).toBe(200);
    expect(payload).toEqual({
      status: "ok",
      db: "connected",
    });
  });
});
