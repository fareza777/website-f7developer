"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  CaretLeftIcon,
  CaretRightIcon,
  PlayIcon,
  GameControllerIcon,
  ClockCounterClockwiseIcon,
  HeartIcon,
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
            <Favorite game={game} />
          </div>
        </div>
        <div className="spot-controls">
          <span>{number(index + 1)}</span>
          <div className="slide-markers">
            {webGames.map((item, i) => (
              <button
                key={item.slug}
                aria-label={`Feature ${item.name}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <span>{number(webGames.length)}</span>
          <button
            className="round-control"
            aria-label="Previous featured game"
            onClick={() => move(-1)}
          >
            <CaretLeftIcon weight="bold" size={18} />
          </button>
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
  ["All games", SquaresFourIcon],
  ["Recently played", ClockCounterClockwiseIcon],
  ["Favorites", HeartIcon],
] as const;

export function GameShelf({ exclude }: { exclude?: string }) {
  const [tab, setTab] = useState(0);
  const ready = useLibraryReady();
  const recent = useShelf("recent");
  const favorites = useShelf("favorites");
  const next = webGames.findIndex((g) => g.slug === exclude) + 1;
  const list = exclude
    ? [...webGames.slice(next), ...webGames.slice(0, next - 1)].slice(0, 3)
    : [webGames, recent, favorites][tab];
  return (
    <section
      className="container arcade"
      id="web-games"
      aria-labelledby="web-heading"
    >
      <div className="shelf-bar">
        <h2 id="web-heading">
          <i className="slashes" aria-hidden="true" />
          {exclude ? "More Web Games" : "Web Games"}
        </h2>
        {!exclude && (
          <div
            className="shelf-tabs"
            role="group"
            aria-label="Filter web games"
          >
            {filters.map(([label, Icon], i) => (
              <button
                key={label}
                disabled={!ready}
                aria-pressed={i === tab}
                onClick={() => setTab(i)}
              >
                <Icon size={17} weight={i === tab ? "fill" : "regular"} />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
      {list.length ? (
        <div className={exclude ? "web-cards more" : "web-cards"}>
          {list.map((game) => (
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
                        : "(max-width: 920px) 48vw, (min-width: 1250px) 20vw, 33vw"
                    }
                  />
                  {game.desktop && (
                    <span className="desktop-badge">Desktop</span>
                  )}
                  <span className="launch-icon">
                    <PlayIcon weight="fill" size={22} />
                  </span>
                </div>
                <h3>{game.name}</h3>
                <p>{game.genre}</p>
              </a>
              <Favorite game={game} />
            </article>
          ))}
        </div>
      ) : (
        <div className="shelf-empty" role="status">
          <p>
            {tab === 1
              ? "Games you play in this browser will appear here."
              : "Tap the heart on a game to save it here on this device."}
          </p>
          <button className="text-link" onClick={() => setTab(0)}>
            Browse all games
          </button>
        </div>
      )}
    </section>
  );
}
