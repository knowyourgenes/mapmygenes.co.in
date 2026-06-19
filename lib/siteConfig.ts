// Canonical site identity. Reused by sitemap, robots, and the llms.txt routes
// so the production URL/name live in exactly one place.
export const siteConfig = {
  siteUrl: "https://mapmygenes.co.in",
  siteName: "mapmygenes.co.in",
  description:
    "A browsable, streaming-style library of genetics - short, answer-first reads " +
    "about food, fitness, sleep, family health and the basics, written for South Asian " +
    "biology. Free for everyone.",
} as const;
