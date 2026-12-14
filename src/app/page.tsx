import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  ArrowRightIcon,
  GooglePlayLogoIcon,
} from "@/components/icons";
import {
  AppCard,
  WebProjects,
  SectionHeading,
  UpdateCard,
  ContactBanner,
} from "@/components/ui";
import { Spotlight, GameShelf } from "@/components/arcade/showcase";
import { Reveal } from "@/components/reveal";
import { LivingHero } from "@/components/living-hero/living-hero";
import {
  games,
  apps,
  updates,
  developerUrl,
  iconPath,
  productPath,
} from "@/lib/data";
import { webGames, cover } from "@/lib/arcade";
import { siteOrigin } from "@/lib/seo";
import { getLatestEdition, discoveryPath, discoverDate } from "@/lib/discover";

const title = "F7 Developer | Free Web Games & Android Apps";
const description =
  "Play Tornado Scale 3D, Corebreaker, Harvest Pit and Chop & Build in your browser. Explore games and apps from F7 Developer in Indonesia.";
export const metadata = {
  ...(siteOrigin
    ? { alternates: { canonical: new URL("/", siteOrigin).href } }
    : {}),
  description,
  openGraph: { title, description, images: [cover(webGames[0])] },
  twitter: {
    card: "summary_large_image" as const,
    title,
    description,
    images: [cover(webGames[0])],
  },
};

export default function Home() {
  const discover = getLatestEdition();
  const preview = discover
    ? ["game", "app"]
        .map((kind) => discover.entries.find((entry) => entry.kind === kind))
        .filter((entry) => entry !== undefined)
    : [];
  const featured = [
    "dawnbound",
    "shardfall",
    "cozy-acres",
    "shadow-depths",
    "swordbound",
    "tidewake",
  ].flatMap((slug) => games.filter((g) => g.slug === slug));
  return (
    <>
      <Spotlight />
      <GameShelf />
      <section className="container play-store">
        <div className="shelf-bar">
          <h2>
            <GooglePlayLogoIcon weight="fill" />
            Android Games
          </h2>
          <Link className="text-link" href="/games/#android-games">
            View all {games.length}
            <ArrowRightIcon size={18} />
          </Link>
        </div>
        <div className="android-row">
          {featured.map((game) => (
            <Link key={game.slug} href={productPath(game)}>
              <Image src={iconPath(game)} alt="" width={360} height={360} />
              <h3>{game.name}</h3>
              <p>{game.genre}</p>
            </Link>
          ))}
        </div>
        <div className="store-notes">
          <a
            className="text-link"
            href={developerUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            F7 Developer on Google Play <ArrowUpRightIcon size={17} />
          </a>
          <a
            href="https://pixelpicked.com/game/4wURejMsb8I/dawnbound-roguelike-rpg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dawnbound on PixelPicked <ArrowUpRightIcon size={15} />
          </a>
        </div>
      </section>
      <section
        className="hero studio-feature"
        aria-labelledby="studio-feature-title"
      >
        <Image
          className="hero-art"
          src="/images/studio-world.webp"
          alt="F7 studio concept art of a traveler facing a ruined citadel beneath a luminous eclipse"
          fill
          sizes="100vw"
        />
        <LivingHero />
        <div className="hero-shade" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" />
              Independent studio · Indonesia
            </span>
            <h2 id="studio-feature-title">
              <span className="hero-word">
                <span>
                  F7 Developer<span className="hero-dot">.</span>
                </span>
              </span>
            </h2>
            <p className="hero-tagline">Small Studio. Big Ideas.</p>
            <p className="hero-description">
              I’m Fajar M. Reza. I build games you can play right here, RPGs for
              Android and tools for everyday work.
            </p>
            <div className="hero-actions">
              <Link href="/studio/" className="button button-primary">
                Meet the studio
                <ArrowUpRightIcon size={20} />
              </Link>
              <Link href="/contact/" className="hero-secondary">
                Get in touch
                <ArrowRightIcon size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className="portfolio">
        <section className="container section">
          <SectionHeading
            title="Apps & Tools"
            href="/products/?category=Apps"
            label={`Explore all ${apps.length} apps`}
          />
          <div className="apps-grid">
            {apps.slice(0, 4).map((app, i) => (
              <Reveal key={app.slug} delay={i * 50}>
                <AppCard product={app} />
              </Reveal>
            ))}
          </div>
        </section>
        <section className="section container">
          <SectionHeading
            title="Web Projects"
            href="/products/?category=Web"
            label="View web projects"
          />
          <Reveal>
            <WebProjects />
          </Reveal>
        </section>
        {discover && (
          <section className="home-discover">
            <div className="container home-discover-inner">
              <div>
                <span className="discover-kicker">
                  BEYOND OUR STUDIO / {discoverDate(discover.date, true)}
                </span>
                <h2>
                  F7 Discover<span>.</span>
                </h2>
                <p>
                  Our picks from independent game and app developers around the
                  world.
                </p>
                <Link href="/discover/" className="text-link">
                  Explore the collection <ArrowUpRightIcon size={20} />
                </Link>
              </div>
              <div className="home-discover-preview">
                {preview.map((entry) => (
                  <Link href={discoveryPath(entry)} key={entry.slug}>
                    <Image
                      src={entry.asset.path}
                      alt={entry.asset.alt}
                      width={100}
                      height={80}
                    />
                    <div>
                      <strong>{entry.name}</strong>
                      <span>
                        {entry.category} · By {entry.developer}
                      </span>
                    </div>
                    <ArrowUpRightIcon size={22} />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
        <section className="section container">
          <SectionHeading
            title="Latest Updates"
            href="/updates/"
            label="View all updates"
          />
          <div className="updates-grid">
            {updates.slice(0, 3).map((update, i) => (
              <Reveal key={update.slug} delay={i * 60}>
                <UpdateCard update={update} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
      <ContactBanner />
    </>
  );
}
