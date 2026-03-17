import { defineConfig } from "drizzle-kit";

import { dbConfig } from "./src/config";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/schema/index.ts",
  out: "./drizzle",
  dbCredentials: {
    url: dbConfig.DATABASE_URL,
  },
});
