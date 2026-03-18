import { z } from "zod";

const envSchema = z.object({
  VITE_API_URL: z.string().optional(),
  DEV: z.boolean().default(false),
});

type Env = z.infer<typeof envSchema>;

function parseEnv(): Env {
  return envSchema.parse({
    VITE_API_URL: import.meta.env.VITE_API_URL,
    DEV: import.meta.env.DEV,
  });
}

const env = parseEnv();

export const config = {
  apiBaseUrl: env.VITE_API_URL?.replace(/\/$/, "") || "/api",
  isDev: env.DEV,
};
