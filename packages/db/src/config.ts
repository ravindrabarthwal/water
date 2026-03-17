import dotenv from "dotenv";
import { z } from "zod";

dotenv.config({ path: new URL("../../../.env", import.meta.url).pathname });

const dbConfigSchema = z.object({
  DATABASE_URL: z.url(),
});

export const dbConfig = dbConfigSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
});

export type DbConfig = typeof dbConfig;
