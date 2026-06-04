import Link from "next/link";
import type { HomepageContent } from "../sanity/fetch";

export default function SiteFooter({ content }: { content: HomepageContent }) {
  return (
    <footer className="footer section">
      <div className="container footer__inner">
        <p className="footer__mission">{content.missionLine}</p>
        <div className="footer__row">
          <div className="footer__links">
            {content.footerLinks?.map((l) => (
              <Link
                key={l.href + l.label}
                href={l.href}
                className="footer__link"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="footer__copy">{content.footerCopy}</div>
        </div>
      </div>
    </footer>
  );
}
