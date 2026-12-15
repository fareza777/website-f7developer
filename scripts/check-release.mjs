import { checkProductionSource } from "./release-policy.mjs";

// Wrangler also invokes custom build commands during local development.
if (process.env.WRANGLER_COMMAND === "deploy") {
  checkProductionSource(process.env);
  await import("./verify-export.mjs");
}
