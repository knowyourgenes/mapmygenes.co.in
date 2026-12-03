import Link from "next/link";
import type { TileCard as TileT } from "../sanity/fetch";

export default function TileCard({ tile }: { tile: TileT }) {
  const desc = tile.shortAnswer || tile.hook;
  return (
    <Link href={`/title/${tile.slug}`} className="tile">
      <div className="tile__poster">
        {tile.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="tile__img"
            src={`${tile.image}?w=560&h=315&fit=crop&auto=format`}
            alt={`Cover image for ${tile.title}`}
            width={560}
            height={315}
            loading="lazy"
          />
        ) : null}
        {tile.runtime ? (
          <span className="tile__runtime">{tile.runtime}</span>
        ) : null}
      </div>
      <div className="tile__body">
        <span className="tile__title">{tile.title}</span>
        {desc ? <span className="tile__desc">{desc}</span> : null}
        <div className="tile__trust">
          <span className="tile__verified">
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
            Reviewed
          </span>
          {tile.sourceCount ? (
            <span className="tile__dot">
              · {tile.sourceCount}{" "}
              {tile.sourceCount === 1 ? "source" : "sources"}
            </span>
          ) : null}
          {tile.genesInPlay?.length ? (
            <span className="tile__dot">· {tile.genesInPlay.length} genes</span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
