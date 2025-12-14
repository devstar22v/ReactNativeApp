import { PluginManager } from "@rndev/shared/plugins";

let pluginsLoaded = false;
export async function loadAllPlugins() {
  if (pluginsLoaded) {
    return;
  }
  // Load plugins here. Order of plugin loading matter.
  // Queue provider(s)
  await import("@rndev/plugins/queue-liteque");
  await import("@rndev/plugins/queue-restate");
  await import("@rndev/plugins/search-meilisearch");
  await import("@rndev/plugins/ratelimit-memory");
  PluginManager.logAllPlugins();
  pluginsLoaded = true;
}
