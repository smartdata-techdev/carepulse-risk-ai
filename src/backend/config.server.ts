import process from "node:process";

/**
 * Server-only runtime configuration.
 * The `.server.ts` suffix ensures Vite never bundles this module into client code.
 */
export function getServerConfig() {
  return {
    nodeEnv: process.env.NODE_ENV ?? "development",
    apiBaseUrl: process.env.API_BASE_URL ?? "",
  };
}

