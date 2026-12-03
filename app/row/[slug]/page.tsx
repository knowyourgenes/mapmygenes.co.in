import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteChrome from "../../../components/SiteChrome";
import TileCard from "../../../components/TileCard";
import {
  getRowBySlug,
  getRowSlugs,
  getSiteContent,
  getTileIndex,
} from "../../../sanity/fetch";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getRowSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const row = await getRowBySlug(slug);
  if (!row) return { title: "Not found" };
  return { title: row.title, description: row.blurb };
}

export default async function RowPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [row, content, index] = await Promise.all([
    getRowBySlug(slug),
    getSiteContent(),
    getTileIndex(),
  ]);
  if (!row) notFound();

  return (
    <SiteChrome content={content} index={index}>
      <section className="page-head section">
        <div className="container page-head__inner">
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb__sep">›</span>
            <span>{row.title}</span>
          </nav>
          {row.theme ? (
            <p className="billboard__kicker" style={{ marginBottom: 10 }}>
              {row.theme}
            </p>
          ) : null}
          <h1 className="page-head__title">{row.title}</h1>
          {row.blurb ? <p className="page-head__intro">{row.blurb}</p> : null}
        </div>
      </section>

      <section className="section block">
        <div className="container">
          <div className="tile-grid">
            {row.tiles.map((t) => (
              <TileCard key={t.slug} tile={t} />
            ))}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
