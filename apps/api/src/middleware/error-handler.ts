import { type ApiError, ApiErrorSchema } from "@water/shared";
import { HTTPException } from "hono/http-exception";

import { logger } from "../lib/logger";
export type HttpErrorDetails = {
  status: number;
};

export function toErrorResponse(error: unknown): ApiError {
  if (error instanceof HTTPException) {
    return {
      error: error.message,
      code: "HTTP_ERROR",
      details: {
        status: error.status,
      },
    };
  }

  if (error instanceof Error) {
    return {
      error: error.message,
      code: "INTERNAL_SERVER_ERROR",
    };
  }

  return {
    error: "Unexpected error",
    code: "INTERNAL_SERVER_ERROR",
  };
}

export function handleAppError(error: unknown) {
  const payload = ApiErrorSchema.parse(toErrorResponse(error));

  logger.error("request.failed", {
    code: payload.code,
    error: payload.error,
    details: payload.details,
  });

  return payload;
}

export function getErrorStatus(payload: ApiError) {
  if (payload.code !== "HTTP_ERROR") {
    return 500;
  }

  const details = payload.details as HttpErrorDetails | undefined;

  return details?.status ?? 500;
}
