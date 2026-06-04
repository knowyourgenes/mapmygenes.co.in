import type { HomeData } from "../sanity/fetch";
import SiteChrome from "./SiteChrome";
import Billboard from "./Billboard";
import Row from "./Row";

export default function Home({ content, rows, index }: HomeData) {
  return (
    <SiteChrome content={content} index={index}>
      <Billboard content={content} />

      <div className="rows">
        {rows.map((row) => (
          <Row key={row.slug} row={row} />
        ))}
      </div>

      <section className="section block" id="newsletter">
        <div className="container">
          <div className="newsletter__box reveal">
            <p className="newsletter__kicker">New reads every week</p>
            <h2 className="newsletter__title">{content.newsletterTitle}</h2>
            {content.newsletterBody ? (
              <p className="newsletter__body">{content.newsletterBody}</p>
            ) : null}
            <div className="newsletter__form">
              <input
                className="newsletter__input"
                type="email"
                placeholder={content.newsletterPlaceholder || "your@email.com"}
                aria-label="Email address"
              />
              <button type="button" className="btn btn--primary">
                {content.newsletterCta || "Subscribe"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
