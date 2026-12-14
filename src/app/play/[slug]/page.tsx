import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";
import { GameShelf, GameGuide } from "@/components/arcade/showcase";
import { Player } from "@/components/arcade/player";
import { webGames, cover, playPath } from "@/lib/arcade";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return webGames.map(({ slug }) => ({ slug }));
}

async function getGame({ params }: Props) {
  const { slug } = await params;
  return webGames.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const game = await getGame(props);
  const meta = pageMetadata(
    `Play ${game.name} online`,
    game.pitch,
    playPath(game),
  );
  return {
    ...meta,
    openGraph: { ...meta.openGraph, images: [cover(game)] },
    twitter: { ...meta.twitter, images: [cover(game)] },
  };
}

export default async function PlayPage(props: Props) {
  const game = await getGame(props);
  return (
    <>
      <div className="container player-page">
        <Link href="/#web-games" className="back-games">
          <ArrowLeftIcon size={18} />
          Web Games
        </Link>
        <Player key={game.slug} game={game} />
        <section className="game-about">
          <div>
            <span className="eyebrow">{game.genre}</span>
            <h2>How to play</h2>
            <p>{game.pitch}</p>
            <Link href="/studio/" className="text-link">
              By F7 Developer
            </Link>
          </div>
          <GameGuide game={game} />
        </section>
      </div>
      <GameShelf exclude={game.slug} />
    </>
  );
}
