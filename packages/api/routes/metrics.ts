// Import stats to register Prometheus metrics
import "@rndev/trpc/stats";

import { prometheus } from "@hono/prometheus";
import { Hono } from "hono";
import { bearerAuth } from "hono/bearer-auth";
import { register } from "prom-client";

import serverConfig from "@rndev/shared/config";

export const { printMetrics, registerMetrics } = prometheus({
  registry: register,
  prefix: "rndev_",
  collectDefaultMetrics: true,
});

const app = new Hono().get(
  "/",
  bearerAuth({ token: serverConfig.prometheus.metricsToken }),
  printMetrics,
);

export default app;
