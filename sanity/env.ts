// Sanity connection settings. Fill these in .env.local (and in Vercel → Settings → Environment Variables).
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-01-01";

/** True once a Sanity project ID is configured; the blog shows an empty state until then. */
export const isSanityConfigured = /^[a-z0-9-]+$/.test(projectId);
