import type { ReactNode } from "react";
import type { HomepageContent, TileCard } from "../sanity/fetch";
import BrowseBar from "./BrowseBar";
import SiteFooter from "./SiteFooter";

export default function SiteChrome({
  content,
  index,
  children,
}: {
  content: HomepageContent;
  index: TileCard[];
  children: ReactNode;
}) {
  return (
    <>
      <BrowseBar content={content} index={index} />
      {children}
      <SiteFooter content={content} />
    </>
  );
}
