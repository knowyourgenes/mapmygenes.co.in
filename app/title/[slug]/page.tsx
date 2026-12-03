import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteChrome from "../../../components/SiteChrome";
import TileCard from "../../../components/TileCard";
import {
  getSiteContent,
  getTileBySlug,
  getTileIndex,
  getTileSlugs,
} from "../../../sanity/fetch";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getTileSlugs();
  return slugs.map((slug) => ({ slug }));
}

function paragraphs(body?: string): string[] {
  if (!body) return [];
  return body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function formatDate(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tile = await getTileBySlug(slug);
  if (!tile) return { title: "Not found" };
  return {
    title: tile.title,
    description: tile.shortAnswer,
    keywords: tile.keywords,
    openGraph: {
      title: tile.title,
      description: tile.shortAnswer,
      type: "article",
    },
  };
}

export default async function TitlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [tile, content, index] = await Promise.all([
    getTileBySlug(slug),
    getSiteContent(),
    getTileIndex(),
  ]);
  if (!tile) notFound();

  const paras = paragraphs(tile.body);
  const faqs = (tile.faqs ?? []).filter((f) => f.q && f.a);
  const reviewed = formatDate(tile.updatedAt);

  const fullAnswer = [tile.shortAnswer, tile.body].filter(Boolean).join("\n\n");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: tile.title,
        description: tile.shortAnswer,
        articleBody: fullAnswer,
        keywords: (tile.keywords ?? []).join(", "),
        ...(tile.updatedAt
          ? { datePublished: tile.updatedAt, dateModified: tile.updatedAt }
          : {}),
        ...(tile.reviewedBy
          ? {
              reviewedBy: { "@type": "Person", name: tile.reviewedBy },
              author: { "@type": "Person", name: tile.reviewedBy },
            }
          : {}),
        publisher: {
          "@type": "Organization",
          name: `${content.brandName}${content.brandTld}`,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: tile.title,
            acceptedAnswer: { "@type": "Answer", text: fullAnswer },
          },
          ...faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        ],
      },
    ],
  };

  return (
    <SiteChrome content={content} index={index}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="title-hero section">
        <div className="container title-hero__inner">
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb__sep">›</span>
            {tile.rowSlug ? (
              <Link href={`/row/${tile.rowSlug}`}>{tile.rowTitle}</Link>
            ) : null}
            <span className="breadcrumb__sep">›</span>
            <span>Read</span>
          </nav>
          <div className="title-hero__meta">
            {tile.runtime ? (
              <span className="runtime">{tile.runtime}</span>
            ) : null}
            <span className="trust-badge">
              <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden>
                <path
                  d="M20 6L9 17l-5-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Expert-reviewed
            </span>
            {reviewed ? (
              <span className="runtime">Updated {reviewed}</span>
            ) : null}
          </div>
          <h1 className="title-hero__title">{tile.title}</h1>
          {tile.hook ? <p className="title-hero__hook">{tile.hook}</p> : null}

          <div className="title-banner">
            {tile.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="title-banner__img"
                src={`${tile.image}?w=1200&h=560&fit=crop&auto=format`}
                alt={`Cover image for ${tile.title}`}
                width={1200}
                height={560}
              />
            ) : null}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container title-body">
          <div>
            <div className="answer-callout">
              <div className="answer-callout__label">Short answer</div>
              <p className="answer-callout__text">{tile.shortAnswer}</p>
            </div>

            {tile.keyTakeaways?.length ? (
              <div className="takeaways">
                <div className="takeaways__label">Key takeaways</div>
                <ul className="takeaways__list">
                  {tile.keyTakeaways.map((k, i) => (
                    <li key={i}>{k}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {paras.length > 0 ? (
              <div className="synopsis">
                {paras.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            ) : null}

            {faqs.length > 0 ? (
              <div className="faq-block">
                <h2 className="faq-block__title">People also ask</h2>
                {faqs.map((f, i) => (
                  <div className="faq-item" key={i}>
                    <h3 className="faq-item__q">{f.q}</h3>
                    <p className="faq-item__a">{f.a}</p>
                  </div>
                ))}
              </div>
            ) : null}

            {tile.sources?.length ? (
              <div className="sources">
                <div className="sources__label">Sources</div>
                <ul className="sources__list">
                  {tile.sources.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="aside aside--stack">
            {tile.reviewedBy ? (
              <div className="aside__card">
                <div className="aside__label">Reviewed by</div>
                <p className="aside__reviewer">{tile.reviewedBy}</p>
                {reviewed ? (
                  <p className="aside__meta">Last reviewed {reviewed}</p>
                ) : null}
              </div>
            ) : null}
            {tile.genesInPlay?.length ? (
              <div className="aside__card">
                <div className="aside__label">Genes in play</div>
                <div className="genes">
                  {tile.genesInPlay.map((g) => (
                    <span className="gene" key={g}>
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      {tile.more?.length ? (
        <section className="row section block" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="row__head">
              <div className="row__titles">
                <h2 className="row__title">More like this</h2>
                {tile.rowTitle ? (
                  <p className="row__theme">From {tile.rowTitle}</p>
                ) : null}
              </div>
            </div>
            <div className="row__track">
              {tile.more.map((t) => (
                <TileCard key={t.slug} tile={t} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </SiteChrome>
  );
}
