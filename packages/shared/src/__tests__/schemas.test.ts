import { expect, test } from "bun:test";
import { ApiErrorSchema, HealthResponseSchema } from "../schemas";

test("HealthResponseSchema - valid data", () => {
  const validData = { status: "ok", db: "connected" } as const;
  const result = HealthResponseSchema.parse(validData);
  expect(result).toEqual(validData);
});

test("HealthResponseSchema - valid error state", () => {
  const validData = { status: "error", db: "disconnected" } as const;
  const result = HealthResponseSchema.parse(validData);
  expect(result).toEqual(validData);
});

test("HealthResponseSchema - invalid status", () => {
  const invalidData = { status: "invalid", db: "connected" };
  expect(() => HealthResponseSchema.parse(invalidData)).toThrow();
});

test("HealthResponseSchema - invalid db state", () => {
  const invalidData = { status: "ok", db: "invalid" };
  expect(() => HealthResponseSchema.parse(invalidData)).toThrow();
});

test("HealthResponseSchema - missing fields", () => {
  const invalidData = { status: "ok" };
  expect(() => HealthResponseSchema.parse(invalidData)).toThrow();
});

test("ApiErrorSchema - valid data with all fields", () => {
  const validData = { error: "Not found", code: "NOT_FOUND", details: { id: 123 } } as const;
  const result = ApiErrorSchema.parse(validData);
  expect(result).toEqual(validData);
});

test("ApiErrorSchema - valid data without details", () => {
  const validData = { error: "Unauthorized", code: "UNAUTHORIZED" } as const;
  const result = ApiErrorSchema.parse(validData);
  expect(result).toEqual(validData);
});

test("ApiErrorSchema - invalid without error field", () => {
  const invalidData = { code: "ERROR" };
  expect(() => ApiErrorSchema.parse(invalidData)).toThrow();
});

test("ApiErrorSchema - invalid without code field", () => {
  const invalidData = { error: "Something went wrong" };
  expect(() => ApiErrorSchema.parse(invalidData)).toThrow();
});
