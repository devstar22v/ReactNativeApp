import createClient from "openapi-fetch";

import type { components, paths } from "./rndev-api.d.ts";

/**
 * @deprecated Use createrndevClient instead.
 */
export const createHoarderClient = createClient<paths>;

export const createrndevClient = createClient<paths>;

export type rndevAPISchemas = components["schemas"];
