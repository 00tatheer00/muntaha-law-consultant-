import { firm } from "@/lib/site";

/**
 * Absolute URL the site is actually served from. Used for link previews (og:image) and canonical URLs,
 * so shared links resolve on whichever domain Vercel serves.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : firm.url);
