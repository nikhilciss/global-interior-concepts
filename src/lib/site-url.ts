/** Resolve public metadata at build time; Vercel supplies its host automatically. */
const deploymentHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const siteUrl = new URL(
  configuredUrl ||
    (deploymentHost ? `https://${deploymentHost}` : "http://localhost:3000"),
).origin;
