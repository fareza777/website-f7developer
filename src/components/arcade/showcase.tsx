"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import {
  CaretLeftIcon,
  CaretRightIcon,
  PlayIcon,
  GameControllerIcon,
  ClockCounterClockwiseIcon,
  BookmarkSimpleIcon,
  KeyboardIcon,
  DeviceMobileIcon,
  TrophyIcon,
  ShuffleIcon,
  SquaresFourIcon,
  XIcon,
} from "@/components/icons";
import {
  cover,
  panorama,
  playPath,
  webGames,
  type WebGame,
} from "@/lib/arcade";
import { Favorite, useLibraryReady, useShelf } from "./library";
import { Like, LikeSummary, useLikes } from "./likes";

const number = (value: number) => String(value).padStart(2, "0");

export function GameGuide({ game }: { game: WebGame }) {
  return (
    <div className="guide">
      <p>{game.tip}</p>
      <p className="touch-help">
        <strong>{game.touch ? "Touch controls" : "Best on desktop"}</strong>
        {game.touch || game.desktop}
      </p>
      <dl>
        {game.controls.map(([key, action]) => (
          <div key={key}>
            <dt>{action}</dt>
            <dd>
              <kbd>{key}</kbd>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Spotlight() {
  const [index, setIndex] = useState(0);
  const [backdrop, setBackdrop] = useState(webGames[0]);
  const guide = useRef<HTMLDialogElement>(null);
  const swipe = useRef<[number, number] | null>(null);
  const game = webGames[index];
  const first = Math.min(
    Math.floor(index / 4) * 4,
    Math.max(0, webGames.length - 4),
  );
  function move(delta: number) {
    setIndex(
      (current) => (current + delta + webGames.length) % webGames.length,
    );
  }

  return (
    <section
      className="spotlight"
      aria-label="Featured games"
      aria-roledescription="carousel"
      onTouchStart={(event) => {
        const point = event.touches[0];
        swipe.current =
          event.touches.length === 1 ? [point.clientX, point.clientY] : null;
      }}
      onTouchEnd={(event) => {
        if (!swipe.current || guide.current?.open) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - swipe.current[0];
        const dy = point.clientY - swipe.current[1];
        if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 2))
          move(dx > 0 ? -1 : 1);
        swipe.current = null;
      }}
      onTouchCancel={() => {
        swipe.current = null;
      }}
    >
      <div className="spot-art">
        {backdrop !== game && (
          <Image
            src={panorama(backdrop)}
            data-game={backdrop.slug}
            alt=""
            fill
            sizes="100vw"
          />
        )}
        <Image
          key={game.slug}
          className="spot-current"
          data-game={game.slug}
          onLoad={() => setBackdrop(game)}
          src={panorama(game)}
          alt=""
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="container spot-inner">
        <div className="spot-content">
          <div className="spot-kicker">
            <i className="slashes" aria-hidden="true" />
            Featured game
            <span className="feature-index">
              {number(index + 1)} / {number(webGames.length)}
            </span>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div className="spot-copy" key={game.slug}>
              <h1
                aria-label={game.name}
                className={
                  game.title.some((t) => t.length > 9) ? "long-title" : ""
                }
              >
                {game.title[0]} <span>{game.title[1]}</span>
              </h1>
              <div className="game-details">
                <span>{game.genre.replace(" • ", " · ")}</span>
                <span>
                  <KeyboardIcon size={18} />
                  {game.touch && <DeviceMobileIcon size={17} />}
                  {game.touch ? "PC & mobile" : "Desktop"}
                </span>
              </div>
              <p>{game.pitch}</p>
            </div>
          </div>
          <div className="spot-actions">
            {/* A fresh document resets the scroll position and releases the studio WebGL context. */}
            <a href={playPath(game)} className="play-now">
              <PlayIcon weight="fill" size={22} />
              Play Now
            </a>
            <button
              className="guide-open"
              onClick={() => guide.current?.showModal()}
            >
              <GameControllerIcon size={23} weight="bold" />
              How to Play
            </button>
            <Like key={game.slug} game={game} />
            <Favorite game={game} />
          </div>
        </div>
        <div className="spot-controls">
          <button
            className="round-control"
            aria-label="Previous featured game"
            onClick={() => move(-1)}
          >
            <CaretLeftIcon weight="bold" size={18} />
          </button>
          <div className="feature-reel">
            {webGames.slice(first, first + 4).map((item, i) => (
              <button
                key={item.slug}
                aria-label={`Feature ${item.name}`}
                title={item.name}
                aria-pressed={first + i === index}
                onClick={() => setIndex(first + i)}
              >
                <Image src={cover(item)} alt="" width={160} height={90} />
              </button>
            ))}
          </div>
          <button
            className="round-control"
            aria-label="Next featured game"
            onClick={() => move(1)}
          >
            <CaretRightIcon weight="bold" size={18} />
          </button>
        </div>
      </div>
      <dialog
        ref={guide}
        className="game-dialog"
        aria-labelledby="guide-heading"
        onClick={(e) => {
          if (e.target === e.currentTarget) guide.current?.close();
        }}
      >
        <div className="dialog-pad">
          <div className="dialog-heading">
            <h2 id="guide-heading">{game.name}</h2>
            <button
              aria-label="Close controls"
              className="round-control"
              onClick={() => guide.current?.close()}
            >
              <XIcon size={20} />
            </button>
          </div>
          <GameGuide game={game} />
          <a
            href={playPath(game)}
            onClick={() => guide.current?.close()}
            className="play-now"
          >
            <PlayIcon weight="fill" size={22} />
            Play Now
          </a>
        </div>
      </dialog>
    </section>
  );
}

const filters = [
  ["All games", "All", SquaresFourIcon, "web-games"],
  ["Most liked", "Most liked", TrophyIcon, "most-liked"],
  ["Recently played", "Recent", ClockCounterClockwiseIcon, "recent-games"],
  ["Favorites", "Favorites", BookmarkSimpleIcon, "favorites"],
] as const;

function watchHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener("f7:shelf", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("f7:shelf", onChange);
  };
}
function selected() {
  return Math.max(
    0,
    filters.findIndex((item) => "#" + item[3] === location.hash),
  );
}
function setTab(index: number) {
  history.replaceState(history.state, "", "#" + filters[index][3]);
  window.dispatchEvent(new Event("f7:shelf"));
}

export function GameShelf({ exclude }: { exclude?: string }) {
  const tab = useSyncExternalStore(watchHash, selected, () => 0);
  const { stats } = useLikes();
  const ready = useLibraryReady();
  const recent = useShelf("recent");
  const favorites = useShelf("favorites");
  const next = webGames.findIndex((g) => g.slug === exclude) + 1;
  const ranked = tab === 1 && !exclude;
  const list = exclude
    ? [...webGames.slice(next), ...webGames.slice(0, next - 1)].slice(0, 3)
    : ranked
      ? [...webGames].sort(
          (a, b) =>
            (stats?.[b.slug]?.total ?? 0) - (stats?.[a.slug]?.total ?? 0) ||
            (stats?.[b.slug]?.latest ?? 0) - (stats?.[a.slug]?.latest ?? 0),
        )
      : tab === 2
        ? recent
        : tab === 3
          ? favorites
          : webGames;
  function surprise() {
    const candidates = webGames.filter(
      (game) =>
        game.slug !== recent[0]?.slug &&
        (!matchMedia("(pointer: coarse)").matches || game.touch),
    );
    const pool = candidates.length ? candidates : webGames;
    location.assign(playPath(pool[Math.floor(Math.random() * pool.length)]));
  }
  return (
    <section
      className="container arcade"
      id="web-games"
      aria-labelledby="web-heading"
    >
      {!exclude &&
        filters
          .slice(1)
          .map((f) => <span key={f[3]} className="shelf-anchor" id={f[3]} />)}
      <div className="shelf-bar">
        <h2 id="web-heading">
          <i className="slashes" aria-hidden="true" />
          {exclude ? "More Web Games" : "Web Games"}
          {!exclude && (
            <span className="shelf-count" aria-hidden="true">
              {number(list.length)}
            </span>
          )}
        </h2>
        {!exclude && (
          <button
            type="button"
            className="surprise"
            onClick={surprise}
            disabled={!ready}
          >
            <ShuffleIcon weight="bold" size={18} /> Surprise me
          </button>
        )}
        {!exclude && (
          <div
            className="shelf-tabs"
            role="group"
            aria-label="Filter web games"
          >
            {filters.map(([label, short, Icon], i) => (
              <button
                key={label}
                aria-label={label}
                disabled={!ready}
                aria-pressed={i === tab}
                onClick={() => setTab(i)}
              >
                <Icon size={17} weight={i === tab ? "fill" : "regular"} />
                <span className="tab-full">{label}</span>
                <span className="tab-short">{short}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {ranked && <LikeSummary />}
      {list.length ? (
        <div className={exclude ? "web-cards more" : "web-cards"}>
          {list.map((game, i) => (
            <article className="web-game" key={game.slug}>
              <a href={playPath(game)} aria-label={`Play ${game.name}`}>
                <div className="cover">
                  <Image
                    src={cover(game)}
                    width={864}
                    height={486}
                    alt=""
                    sizes={
                      exclude
                        ? "(max-width: 920px) 48vw, 33vw"
                        : "(max-width: 920px) 48vw, (min-width: 1250px) 25vw, 33vw"
                    }
                  />
                  {game.desktop && (
                    <span className="desktop-badge">Desktop</span>
                  )}
                  {ranked && !!stats?.[game.slug]?.total && (
                    <span className="game-rank">#{number(i + 1)}</span>
                  )}
                  <span className="launch-icon">
                    <PlayIcon weight="fill" size={22} />
                  </span>
                </div>
                <h3>{game.name}</h3>
                <p>{game.genre}</p>
              </a>
              <Like game={game} />
              <Favorite game={game} />
            </article>
          ))}
        </div>
      ) : (
        <div className="shelf-empty" role="status">
          <p>
            {tab === 2
              ? "Games you play in this browser will appear here."
              : "Tap the bookmark on a game to save it here on this device."}
          </p>
          <button className="text-link" onClick={() => setTab(0)}>
            Browse all games
          </button>
        </div>
      )}
    </section>
  );
}
