import type { MiddlewareHandler } from "hono";

import { logger } from "../lib/logger";

export const requestLogger: MiddlewareHandler = async (c, next) => {
  const startedAt = performance.now();

  await next();

  logger.info("request.completed", {
    method: c.req.method,
    path: c.req.path,
    status: c.res.status,
    durationMs: Number((performance.now() - startedAt).toFixed(2)),
  });
};
