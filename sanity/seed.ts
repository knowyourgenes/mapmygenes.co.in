/**
 * Push seed-data.ts into the configured Sanity dataset.
 *
 * Required env (in .env.local or .env):
 *   NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, SANITY_API_WRITE_TOKEN (Editor)
 *
 * Run:  pnpm seed
 */

import { createClient } from "@sanity/client";
import { homepageContent, rows, tiles } from "./seed-data";

function loadDotEnv() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require("fs");
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const path = require("path");
    for (const file of [".env.local", ".env"]) {
      const p = path.join(process.cwd(), file);
      if (!fs.existsSync(p)) continue;
      for (const raw of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
        const line = raw.trim();
        if (!line || line.startsWith("#")) continue;
        const eq = line.indexOf("=");
        if (eq === -1) continue;
        const key = line.slice(0, eq).trim();
        let val = line.slice(eq + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) process.env[key] = val;
      }
    }
  } catch {
    // best-effort
  }
}

loadDotEnv();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token =
  process.env.SANITY_API_WRITE_TOKEN || process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !token) {
  console.error(
    "Missing env vars. Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and SANITY_API_WRITE_TOKEN in .env",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2024-10-01",
  useCdn: false,
});

// Genes per tile (the content array doesn't carry these, so they live here).
const GENES: Record<string, string[]> = {
  "same-diet-different-results": ["FTO", "TCF7L2", "MC4R"],
  "afternoon-energy-crash": ["MTHFR", "TMPRSS6", "PER3"],
  "coffee-keeps-you-up": ["CYP1A2", "ADORA2A"],
  "dal-chawal-blood-sugar": ["AMY1", "TCF7L2", "FTO"],
  "milk-bloat": ["LCT", "MCM6"],
  "do-i-need-supplements": ["MTHFR", "VDR", "FUT2"],
  "build-muscle-faster": ["ACTN3", "ACE", "PPARGC1A"],
  "running-injuries": ["COL1A1", "COL5A1", "GDF5"],
  "workout-exhaustion": ["COMT", "IL6", "ACTN3"],
  "nine-hour-sleeper": ["PER3", "CRY1", "CLOCK"],
  "stress-recovery-speed": ["COMT", "FKBP5"],
  "caffeine-anxiety": ["ADORA2A", "CYP1A2"],
  "family-always-tired": ["MTHFR", "TMPRSS6"],
  "health-conversation-parents": ["Family history"],
  "family-diabetes": ["TCF7L2", "FTO", "KCNJ11"],
  "what-is-a-gene": ["Foundational concept"],
  "does-a-dna-test-tell-my-future": ["How to read any result"],
  "can-my-genes-change": ["Epigenetics"],
  "alcohol-flush-asian": ["ALDH2", "ADH1B"],
  "high-cholesterol-genetic": ["APOE", "LDLR", "PCSK9"],
  "south-asian-belly-fat": ["Thin-fat phenotype"],
  "stress-sugar-cravings": ["FTO", "LEP", "GHRL"],
  "thalassemia-screening-marriage": ["HBB"],
  "how-accurate-are-dna-tests": ["Reference panels"],
};

const REVIEWED_AT = "2026-06-04T00:00:00.000Z";

// Best-effort placeholder cover image per tile. Deterministic per slug, and
// Sanity dedupes identical bytes, so re-runs reuse the same asset. Replace any
// of these with a real topical image in /studio.
async function uploadImage(slug: string): Promise<string | null> {
  try {
    const res = await fetch(`https://picsum.photos/seed/mmg-${slug}/800/450`);
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    const asset = await client.assets.upload("image", buf, {
      filename: `${slug}.jpg`,
      contentType: "image/jpeg",
    });
    return asset._id;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// SAFETY GUARD
// This script DELETES every existing content document before recreating it
// from the seed data. Without these checks a single `pnpm seed` pointed at a
// live dataset destroys all editorial work, with no undo.
//   --dry-run            show the target and exit without writing anything
//   --force-production   required to run against the "production" dataset
// ---------------------------------------------------------------------------
const seedArgv = process.argv.slice(2);
const DRY_RUN = seedArgv.includes("--dry-run");
const FORCE_PRODUCTION = seedArgv.includes("--force-production");

async function confirmDestructive(): Promise<void> {
  const ds = String(dataset);
  console.log("");
  console.log("  ***  DESTRUCTIVE OPERATION  ***");
  console.log("  project : " + String(projectId));
  console.log("  dataset : " + ds);
  console.log("  This deletes ALL existing content documents in that dataset,");
  console.log("  then recreates them from seed-data. Editorial changes are lost.");
  console.log("");

  if (DRY_RUN) {
    console.log("  --dry-run given: nothing will be written. Exiting.");
    process.exit(0);
  }

  if (ds === "production" && !FORCE_PRODUCTION) {
    console.error("  REFUSING to run against the \"production\" dataset.");
    console.error("  Back up first:  npx sanity dataset export " + ds + " backup.tar.gz");
    console.error("  Then re-run with --force-production if you really mean it.");
    process.exit(1);
  }

  if (!process.stdin.isTTY) {
    console.error("  No interactive terminal, so no confirmation is possible.");
    console.error("  Re-run from a terminal, or use --dry-run to preview.");
    process.exit(1);
  }

  const readline = await import("node:readline/promises");
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question('  Type the dataset name ("' + ds + '") to continue: ');
  rl.close();
  if (answer.trim() !== ds) {
    console.error("  Confirmation did not match. Aborted.");
    process.exit(1);
  }
}

async function run() {
  await confirmDestructive();

  console.log(`Seeding project=${projectId} dataset=${dataset}`);

  console.log(`Uploading ${tiles.length} placeholder cover images…`);
  const uploaded = await Promise.all(
    tiles.map(async (t) => [t.slug, await uploadImage(t.slug)] as const),
  );
  const imageBySlug: Record<string, string> = {};
  for (const [slug, id] of uploaded) if (id) imageBySlug[slug] = id;
  console.log(
    `Uploaded ${Object.keys(imageBySlug).length}/${tiles.length} images.`,
  );

  const oldIds = await client.fetch<string[]>(
    `*[_type in ["row", "tile"]]._id`,
  );
  if (oldIds.length > 0)
    console.log(`Deleting ${oldIds.length} existing content docs.`);

  const tx = client.transaction();
  for (const id of oldIds) tx.delete(id);

  const { featuredTileSlug, ...homepageFields } = homepageContent;

  tx.createOrReplace({
    _id: "homepage.singleton",
    _type: "homepage",
    ...homepageFields,
    featuredTile: { _type: "reference", _ref: `tile.${featuredTileSlug}` },
  });

  for (const r of rows) {
    tx.createOrReplace({
      _id: `row.${r.slug}`,
      _type: "row",
      title: r.title,
      slug: { _type: "slug", current: r.slug },
      theme: r.theme,
      blurb: r.blurb,
      order: r.order,
    });
  }

  for (const t of tiles) {
    tx.createOrReplace({
      _id: `tile.${t.slug}`,
      _type: "tile",
      title: t.title,
      slug: { _type: "slug", current: t.slug },
      row: { _type: "reference", _ref: `row.${t.rowSlug}` },
      runtime: t.runtime,
      hook: t.hook,
      shortAnswer: t.shortAnswer,
      body: t.body,
      genesInPlay: t.genesInPlay?.length
        ? t.genesInPlay
        : (GENES[t.slug] ?? []),
      keyTakeaways: t.keyTakeaways ?? [],
      faqs: (t.faqs ?? []).map((f, i) => ({
        _type: "faq",
        _key: `f${i}`,
        q: f.q,
        a: f.a,
      })),
      reviewedBy: t.reviewedBy,
      sources: t.sources ?? [],
      keywords: t.keywords ?? [],
      updatedAt: REVIEWED_AT,
      order: t.order,
      ...(imageBySlug[t.slug]
        ? {
            image: {
              _type: "image",
              asset: { _type: "reference", _ref: imageBySlug[t.slug] },
            },
          }
        : {}),
    });
  }

  const result = await tx.commit();
  console.log(`Seeded ${result.results.length} documents.`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
