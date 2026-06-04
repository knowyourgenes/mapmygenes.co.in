import Link from "next/link";
import type { HomepageContent } from "../sanity/fetch";
import { ArrowRight } from "./Icons";

export default function Billboard({ content }: { content: HomepageContent }) {
  const featured = content.featured;
  const href = featured ? `/title/${featured.slug}` : "#";
  const bg = featured?.image
    ? {
        backgroundImage: `url(${featured.image}?w=1600&h=900&fit=crop&auto=format)`,
      }
    : undefined;

  return (
    <section className="billboard section">
      {bg ? <div className="billboard__bg" style={bg} aria-hidden /> : null}
      <div className="container billboard__inner">
        <div className="billboard__meta">
          {content.billboardKicker ? (
            <span className="billboard__kicker">{content.billboardKicker}</span>
          ) : null}
          {featured?.runtime ? (
            <span className="runtime">{featured.runtime}</span>
          ) : null}
        </div>

        <h1 className="billboard__title">{content.billboardTitle}</h1>
        {content.billboardLogline ? (
          <p className="billboard__logline">{content.billboardLogline}</p>
        ) : null}

        <div className="billboard__btns">
          <Link href={href} className="btn btn--primary">
            {content.billboardReadLabel || "Read the story"}
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
