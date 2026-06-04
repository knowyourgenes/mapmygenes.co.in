import Link from "next/link";
import type { Row as RowT } from "../sanity/fetch";
import TileCard from "./TileCard";

export default function Row({ row }: { row: RowT }) {
  if (!row.tiles?.length) return null;
  return (
    <section className="row section reveal" id={`row-${row.slug}`}>
      <div className="container">
        <div className="row__head">
          <div className="row__titles">
            <h2 className="row__title">{row.title}</h2>
            {row.theme ? <p className="row__theme">{row.theme}</p> : null}
          </div>
          <Link href={`/row/${row.slug}`} className="row__all">
            See all →
          </Link>
        </div>
        <div className="row__track">
          {row.tiles.map((t) => (
            <TileCard key={t.slug} tile={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
