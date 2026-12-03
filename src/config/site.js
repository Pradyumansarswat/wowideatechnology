// Single source of truth for site-wide SEO values.
// Set VITE_SITE_URL in .env (or Vercel env vars) to your real domain, e.g. https://www.wowideatechnology.com
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://www.yourdomain.com"
).replace(/\/$/, "");

export const SITE_NAME = "WowIdea Technology";
export const DEFAULT_TITLE = "WowIdea Technology | Digital Marketing & Web Development";
export const DEFAULT_DESCRIPTION =
  "WowIdea Technology helps businesses grow with digital marketing, social media marketing, and professional web development solutions.";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

export const PHONE_DISPLAY = "+91 91166 66185";
export const PHONE_LINK = "+919116666185";
export const EMAIL_PRIMARY = "hr@wowidea.in";
export const EMAIL_SECONDARY = "nandanpareek.india@gmail.com";
