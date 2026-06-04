"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { TileCard } from "../sanity/fetch";
import { SearchIcon } from "./Icons";

export default function SearchBox({
  index,
  placeholder,
}: {
  index: TileCard[];
  placeholder: string;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return index
      .filter((t) => {
        const hay =
          `${t.title} ${t.hook ?? ""} ${t.shortAnswer} ${t.rowTitle ?? ""} ${(t.genesInPlay ?? []).join(" ")}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 7);
  }, [query, index]);

  const show = open && query.trim().length > 0;

  return (
    <div className="search">
      <div className="search__field">
        <SearchIcon className="search__icon" />
        <input
          className="search__input"
          type="text"
          value={query}
          placeholder={placeholder}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          aria-label="Search the library"
        />
      </div>
      {show ? (
        <div className="search__results">
          {results.length > 0 ? (
            results.map((t) => (
              <Link
                key={t.slug}
                href={`/title/${t.slug}`}
                className="search__result"
              >
                <div className="search__result-q">{t.title}</div>
                {t.rowTitle ? (
                  <div className="search__result-row">{t.rowTitle}</div>
                ) : null}
              </Link>
            ))
          ) : (
            <div className="search__empty">
              Nothing in the library matches that yet.
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
