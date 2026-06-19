import { getClient } from "./client";
import { isSanityConfigured } from "./env";
import {
  homepageQuery,
  rowsQuery,
  tileIndexQuery,
  tileSlugsQuery,
  tileBySlugQuery,
  rowSlugsQuery,
  rowBySlugQuery,
} from "./queries";

export type NavLink = { label: string; href: string };

export type TileCard = {
  slug: string;
  title: string;
  runtime?: string;
  hook?: string;
  shortAnswer: string;
  genesInPlay?: string[];
  reviewedBy?: string;
  sourceCount?: number;
  image?: string;
  rowTitle?: string;
  rowSlug?: string;
  updatedAt?: string;
  order?: number;
};

export type TileFaq = { q?: string; a?: string };

export type TileFull = TileCard & {
  body?: string;
  keyTakeaways?: string[];
  faqs?: TileFaq[];
  sources?: string[];
  keywords?: string[];
  updatedAt?: string;
  more: TileCard[];
};

export type Row = {
  slug: string;
  title: string;
  theme?: string;
  blurb?: string;
  order: number;
  tiles: TileCard[];
};

export type HomepageContent = {
  brandName: string;
  brandTld: string;
  tagline: string;
  searchPlaceholder: string;
  browseNav: NavLink[];
  billboardKicker: string;
  billboardTitle: string;
  billboardLogline: string;
  billboardReadLabel: string;
  featured?: TileCard | null;
  newsletterTitle: string;
  newsletterBody: string;
  newsletterPlaceholder: string;
  newsletterCta: string;
  missionLine: string;
  footerLinks: NavLink[];
  footerCopy: string;
};

export type HomeData = {
  content: HomepageContent;
  rows: Row[];
  index: TileCard[];
};

function ensureClient() {
  const client = getClient();
  if (!isSanityConfigured || !client) {
    throw new Error(
      "Sanity is not configured. Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET in .env, then run `pnpm seed`.",
    );
  }
  return client;
}

export async function getHomeData(): Promise<HomeData> {
  const client = ensureClient();
  const [content, rows, index] = await Promise.all([
    client.fetch<HomepageContent | null>(homepageQuery),
    client.fetch<Row[]>(rowsQuery),
    client.fetch<TileCard[]>(tileIndexQuery),
  ]);
  if (!content)
    throw new Error("No homepage document found in Sanity. Run `pnpm seed`.");
  return { content, rows: rows ?? [], index: index ?? [] };
}

export async function getSiteContent(): Promise<HomepageContent> {
  const client = ensureClient();
  const content = await client.fetch<HomepageContent | null>(homepageQuery);
  if (!content) throw new Error("No homepage document found. Run `pnpm seed`.");
  return content;
}

export async function getTileIndex(): Promise<TileCard[]> {
  const client = getClient();
  if (!isSanityConfigured || !client) return [];
  return (await client.fetch<TileCard[]>(tileIndexQuery)) ?? [];
}

export async function getTileSlugs(): Promise<string[]> {
  const client = getClient();
  if (!isSanityConfigured || !client) return [];
  return (await client.fetch<string[]>(tileSlugsQuery)) ?? [];
}

export async function getTileBySlug(slug: string): Promise<TileFull | null> {
  const client = ensureClient();
  return await client.fetch<TileFull | null>(tileBySlugQuery, { slug });
}

export async function getRowSlugs(): Promise<string[]> {
  const client = getClient();
  if (!isSanityConfigured || !client) return [];
  return (await client.fetch<string[]>(rowSlugsQuery)) ?? [];
}

export async function getRowBySlug(slug: string): Promise<Row | null> {
  const client = ensureClient();
  return await client.fetch<Row | null>(rowBySlugQuery, { slug });
}
