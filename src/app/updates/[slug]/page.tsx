import Image from "next/image";
import { GamePreview } from "@/components/arcade/game-preview";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  type Product,
  formatDate,
  iconPath,
  playUrl,
  productPath,
} from "@/lib/data";
import { updates, updateName } from "@/lib/updates";
import { cover, panorama, playPath } from "@/lib/arcade";
import { pageMetadata } from "@/lib/seo";
import { ArrowLeftIcon, ArrowUpRightIcon, PlayIcon } from "@/components/icons";
import { UpdateCard } from "@/components/ui";

export const dynamicParams = false;
export function generateStaticParams() {
  return updates.map((u) => ({ slug: u.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const u = updates.find((u) => u.slug === slug);
  if (!u) return {};
  const title = "game" in u ? `${updateName(u)} · ${u.title}` : u.title;
  const metadata = pageMetadata(title, u.summary, `/updates/${slug}/`);
  if (!("game" in u)) return metadata;
  const images = [cover(u.game)];
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: u.date,
      images,
    },
    twitter: { ...metadata.twitter, images },
  };
}
export default async function UpdatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const update = updates.find((u) => u.slug === slug);
  if (!update) notFound();
  const web = "game" in update;
  const name = updateName(update);
  return (
    <>
      <article
        className={`container article-page${web ? " release-page" : ""}`}
      >
        <Link className="back-link" href="/updates/">
          <ArrowLeftIcon size={17} />
          All updates
        </Link>
        <header className={web ? "release-header" : undefined}>
          {web && (
            <div className="release-art">
              <Image
                src={panorama(update.game)}
                alt=""
                fill
                priority
                decoding="sync"
                sizes="100vw"
              />
            </div>
          )}
          <div className="article-meta">
            <span>{name}</span>
            <time dateTime={update.date}>{formatDate(update.date)}</time>
          </div>
          <h1>{update.title}</h1>
          <p className="article-summary">{update.summary}</p>
          {web && (
            <a className="button button-primary" href={playPath(update.game)}>
              <PlayIcon weight="fill" size={18} />
              Play {name}
            </a>
          )}
        </header>
        {!web && (
          <div className="article-image">
            <Image
              src={iconPath(update.product)}
              alt={`${name} official artwork`}
              width={800}
              height={800}
              priority
            />
          </div>
        )}
        <div className={web ? "release-content" : undefined}>
          <div className="article-body">
            {update.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {web && update.preview && (
              <GamePreview
                slug={update.game.slug}
                title={update.game.name}
                cover={cover(update.game)}
              />
            )}
            {!web && (
              <StoreNotes
                product={update.product}
                date={update.date}
                changes={update.changes}
              />
            )}
          </div>
          {web && (
            <section className="release-tips">
              <h2>Quick tips</h2>
              <ul>
                {update.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
      <section className="section container related-updates">
        <h2 className="related-heading">More from the studio</h2>
        <div className="updates-grid">
          {updates
            .filter((u) => u.slug !== slug)
            .slice(0, 3)
            .map((u) => (
              <UpdateCard key={u.slug} update={u} />
            ))}
        </div>
      </section>
    </>
  );
}

function StoreNotes({
  product,
  date,
  changes,
}: {
  product: Product;
  date: string;
  changes: string[];
}) {
  return (
    <>
      <h2>What’s changed</h2>
      <ul>
        {changes.map((change) => (
          <li key={change}>{change}</li>
        ))}
      </ul>
      <a
        className="button button-primary"
        href={playUrl(product)}
        target="_blank"
        rel="noopener noreferrer"
      >
        View on Google Play
        <ArrowUpRightIcon size={18} />
      </a>
      <p className="article-source">
        Based on the official Google Play release notes dated {formatDate(date)}
        .{" "}
        <a href={playUrl(product)} target="_blank" rel="noopener noreferrer">
          Read the store listing.
        </a>
      </p>
      <Link className="text-link" href={productPath(product)}>
        Discover {product.name}
        <ArrowUpRightIcon size={18} />
      </Link>
    </>
  );
}
