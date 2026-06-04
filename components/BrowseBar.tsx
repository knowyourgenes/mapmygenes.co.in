import Link from "next/link";
import type { HomepageContent, TileCard } from "../sanity/fetch";
import SearchBox from "./SearchBox";
import NavMenu from "./NavMenu";
import { LogoMark } from "./Icons";

export default function BrowseBar({
  content,
  index,
}: {
  content: HomepageContent;
  index: TileCard[];
}) {
  return (
    <header className="browsebar section" id="top">
      <div className="container browsebar__inner">
        <Link
          href="/"
          className="brand"
          aria-label={`${content.brandName}${content.brandTld}`}
        >
          <span className="brand__mark">
            <LogoMark />
          </span>
          <span className="brand__text">
            <span className="brand__name">
              {content.brandName}
              <span>{content.brandTld}</span>
            </span>
            {content.tagline ? (
              <span className="brand__tag">{content.tagline}</span>
            ) : null}
          </span>
        </Link>

        <NavMenu links={content.browseNav ?? []} />

        <div className="browsebar__search">
          <SearchBox
            index={index}
            placeholder={content.searchPlaceholder || "Search…"}
          />
        </div>
      </div>
    </header>
  );
}
