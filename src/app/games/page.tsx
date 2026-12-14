import { Suspense } from "react";
import { Catalog, CatalogLoading } from "@/components/catalog";
import { GameShelf } from "@/components/arcade/showcase";
import { ContactBanner } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Games",
  "Play browser games and explore original Android games from F7 Developer, from dark fantasy card strategy to roguelike, idle, survival, and puzzle adventures.",
  "/games/",
);
export default function GamesPage() {
  return (
    <>
      <h1 className="sr-only">F7 games</h1>
      <GameShelf />
      <div id="android-games" className="container android-heading">
        <h2>
          <i className="slashes" aria-hidden="true" />
          Android Games
        </h2>
        <p>Explore the F7 collection on Google Play.</p>
      </div>
      <Suspense fallback={<CatalogLoading />}>
        <Catalog mode="games" />
      </Suspense>
      <ContactBanner />
    </>
  );
}
