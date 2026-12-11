import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { getServerConfig } from "../config.server";

export const getHealthStatus = createServerFn({ method: "GET" }).handler(async () => {
  const config = getServerConfig();
  return {
    status: "ok",
    service: "carepulse-risk-ai",
    mode: config.nodeEnv,
    timestamp: new Date().toISOString(),
  };
});

export const getGreeting = createServerFn({ method: "POST" })
  .validator(z.object({ name: z.string().min(1) }))
  .handler(async ({ data }) => {
    const config = getServerConfig();
    return {
      greeting: `Hello, ${data.name}!`,
      mode: config.nodeEnv,
    };
  });

