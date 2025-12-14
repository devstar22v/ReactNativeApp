import { Hono } from "hono";

import serverConfig from "@rndev/shared/config";
import { Context } from "@rndev/trpc";

const version = new Hono<{
  Variables: {
    ctx: Context;
  };
}>().get("/", (c) => {
  return c.json({
    version: serverConfig.serverVersion ?? "unknown",
  });
});

export default version;
