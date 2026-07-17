declare module "cloudflare:workers" {
  /** Runtime bindings are supplied by Cloudflare and narrowed at each use. */
  export const env: Readonly<Record<string, unknown>> & { DB?: unknown };
}
