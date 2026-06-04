"use client";

import { useState } from "react";
import Link from "next/link";
import type { NavLink } from "../sanity/fetch";
import { MenuIcon, CloseIcon, ChevronDown } from "./Icons";

export default function NavMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="navmenu">
      <button
        type="button"
        className="navmenu__btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Browse menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
        <span className="navmenu__label">Browse</span>
        <span className="navmenu__caret">
          <ChevronDown size={14} />
        </span>
      </button>

      {open ? (
        <>
          <button
            type="button"
            className="navmenu__backdrop"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div className="navmenu__panel" role="menu">
            <div className="navmenu__heading">Browse the library</div>
            {links?.map((l) => (
              <Link
                key={l.href + l.label}
                href={l.href}
                role="menuitem"
                className="navmenu__link"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
