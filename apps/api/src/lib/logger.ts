import pino from "pino";

import { apiConfig } from "../config";

const devTransport = {
  target: "pino-pretty",
  options: {
    colorize: true,
    translateTime: "SYS:standard",
    ignore: "pid,hostname",
  },
};

const _pino = pino({
  level: apiConfig.LOG_LEVEL,
  ...(apiConfig.NODE_ENV === "development" ? { transport: devTransport } : {}),
});

export const logger = {
  debug(message: string, context?: Record<string, unknown>) {
    _pino.debug(context ?? {}, message);
  },
  info(message: string, context?: Record<string, unknown>) {
    _pino.info(context ?? {}, message);
  },
  warn(message: string, context?: Record<string, unknown>) {
    _pino.warn(context ?? {}, message);
  },
  error(message: string, context?: Record<string, unknown>) {
    _pino.error(context ?? {}, message);
  },
};
