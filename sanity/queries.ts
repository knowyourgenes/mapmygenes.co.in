import { groq } from "next-sanity";

const tileCard = `{
  "slug": slug.current,
  title,
  runtime,
  hook,
  shortAnswer,
  genesInPlay,
  reviewedBy,
  "sourceCount": count(sources),
  "image": image.asset->url,
  "rowTitle": row->title,
  "rowSlug": row->slug.current,
  updatedAt,
  order
}`;

export const homepageQuery = groq`*[_type == "homepage"] | order(_updatedAt desc)[0] {
  brandName, brandTld, tagline, searchPlaceholder,
  browseNav[]{ label, href },
  billboardKicker, billboardTitle, billboardLogline, billboardReadLabel,
  "featured": featuredTile->{
    "slug": slug.current, title, runtime, hook, shortAnswer, genesInPlay,
    "image": image.asset->url
  },
  newsletterTitle, newsletterBody, newsletterPlaceholder, newsletterCta,
  missionLine,
  footerLinks[]{ label, href },
  footerCopy
}`;

export const rowsQuery = groq`*[_type == "row"] | order(order asc) {
  "slug": slug.current,
  title, theme, blurb, order,
  "tiles": *[_type == "tile" && references(^._id)] | order(order asc) ${tileCard}
}`;

export const tileIndexQuery = groq`*[_type == "tile"] | order(order asc) ${tileCard}`;

export const tileSlugsQuery = groq`*[_type == "tile" && defined(slug.current)][].slug.current`;

export const tileBySlugQuery = groq`*[_type == "tile" && slug.current == $slug][0] {
  "slug": slug.current,
  title, runtime, hook, shortAnswer, body, genesInPlay,
  keyTakeaways,
  faqs[]{ q, a },
  reviewedBy,
  sources,
  keywords,
  updatedAt,
  "image": image.asset->url,
  "rowTitle": row->title,
  "rowSlug": row->slug.current,
  "more": *[_type == "tile" && row._ref == ^.row._ref && slug.current != ^.slug.current] | order(order asc)[0...6] ${tileCard}
}`;

export const rowSlugsQuery = groq`*[_type == "row" && defined(slug.current)][].slug.current`;

export const rowBySlugQuery = groq`*[_type == "row" && slug.current == $slug][0] {
  "slug": slug.current,
  title, theme, blurb,
  "tiles": *[_type == "tile" && references(^._id)] | order(order asc) ${tileCard}
}`;
