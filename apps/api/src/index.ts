import { app } from "./app";
import { apiConfig } from "./config";

export default {
  port: apiConfig.PORT,
  fetch: app.fetch,
};
