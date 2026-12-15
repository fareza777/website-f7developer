import { Suspense } from "react";
import { Catalog, CatalogLoading } from "@/components/catalog";
import { PageIntro, ContactBanner } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Updates",
  "Play new browser games, pick up tips for your first run and catch up on Android game and app updates from F7 Developer.",
  "/updates/",
);
export default function UpdatesPage() {
  return (
    <>
      <div className="updates-intro">
        <PageIntro
          eyebrow="From the studio"
          title="Latest Updates"
          text="New web games, tips for your first run and Android release notes."
        />
      </div>
      <Suspense fallback={<CatalogLoading />}>
        <Catalog mode="updates" />
      </Suspense>
      <ContactBanner />
    </>
  );
}
