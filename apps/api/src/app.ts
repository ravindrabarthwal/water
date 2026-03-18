import { Hono } from "hono";
import { cors } from "hono/cors";
import type { ContentfulStatusCode } from "hono/utils/http-status";

import { apiConfig } from "./config";
import { getErrorStatus, handleAppError } from "./middleware/error-handler";
import { requestLogger } from "./middleware/logger";
import { healthRouter } from "./routes/health";

export const app = new Hono();

app.use("*", cors({ origin: apiConfig.CORS_ORIGIN }));
app.use("*", requestLogger);

app.onError((error, c) => {
  const payload = handleAppError(error);
  const status = getErrorStatus(payload) as ContentfulStatusCode;

  return c.json(payload, status);
});

app.route("/", healthRouter);
