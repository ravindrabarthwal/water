import { describe, expect, test } from "bun:test";
import { ApiErrorSchema } from "@water/shared";
import { Hono } from "hono";

import { handleAppError, toErrorResponse } from "../middleware/error-handler";

describe("error handling", () => {
  test("serializes thrown errors to the shared API error shape", async () => {
    const app = new Hono();

    app.onError((error, c) => c.json(handleAppError(error), 500));
    app.get("/error", () => {
      throw new Error("Synthetic failure");
    });

    const response = await app.request("/error");
    const payload = ApiErrorSchema.parse(await response.json());

    expect(response.status).toBe(500);
    expect(payload.code).toBe("INTERNAL_SERVER_ERROR");
    expect(payload.error).toBe("Synthetic failure");
  });

  test("maps native errors into structured payloads", () => {
    const payload = ApiErrorSchema.parse(toErrorResponse(new Error("boom")));

    expect(payload).toEqual({
      error: "boom",
      code: "INTERNAL_SERVER_ERROR",
    });
  });
});
