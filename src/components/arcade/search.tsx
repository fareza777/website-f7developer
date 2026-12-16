"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AndroidLogoIcon,
  MagnifyingGlassIcon,
  PlayIcon,
  XIcon,
} from "@/components/icons";
import { cover, playPath, webGames } from "@/lib/arcade";

export type StoreEntry = {
  name: string;
  genre: string;
  image: string;
  href: string;
};
const browserGames = webGames.map((game) => ({
  name: game.name,
  genre: game.genre,
  image: cover(game),
  href: playPath(game),
}));

export function SearchGames({ android }: { android: StoreEntry[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [platform, setPlatform] = useState("All");
  const pool =
    platform === "Browser"
      ? browserGames
      : platform === "Android"
        ? android
        : [...browserGames, ...android];
  const results = pool.filter((game) =>
    `${game.name} ${game.genre}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open], #mobile-menu")
      ) {
        event.preventDefault();
        setOpen(true);
        dialog.current?.showModal();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        aria-label="Search games"
        className="search-toggle"
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <MagnifyingGlassIcon size={20} weight="bold" />{" "}
        <span>Search games</span>
        <kbd>Ctrl K</kbd>
      </button>
      <dialog
        className="game-dialog finder"
        ref={dialog}
        aria-label="Search F7 games"
        onClose={() => {
          setOpen(false);
          setQuery("");
          setPlatform("All");
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-pad">
          <div className="dialog-heading">
            <MagnifyingGlassIcon size={23} />
            <input
              aria-label="Search by title or genre"
              type="search"
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.preventDefault();
                  dialog.current?.close();
                }
              }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title or genre"
            />
            <button
              className="round-control"
              aria-label="Close search"
              onClick={() => dialog.current?.close()}
            >
              <XIcon size={20} />
            </button>
          </div>
          <div
            className="search-platforms"
            role="group"
            aria-label="Game platform"
          >
            {["All", "Browser", "Android"].map((label) => (
              <button
                type="button"
                key={label}
                aria-pressed={label === platform}
                onClick={() => setPlatform(label)}
              >
                {label}
              </button>
            ))}
            <span>
              {results.length} {results.length === 1 ? "game" : "games"}
            </span>
          </div>
          <div className="results">
            {!results.length && (
              <p role="status">No games found. Try another title or genre.</p>
            )}
            {open &&
              results.map((item) => {
                const playable = item.href.startsWith("/play/");
                return (
                  <a
                    href={item.href}
                    key={item.href}
                    onClick={() => dialog.current?.close()}
                  >
                    <Image src={item.image} alt="" width={62} height={48} />
                    <div>
                      <strong>{item.name}</strong>
                      <small>
                        {playable ? "Play in browser" : "Android"} ·{" "}
                        {item.genre}
                      </small>
                    </div>
                    {playable ? (
                      <PlayIcon size={20} weight="fill" />
                    ) : (
                      <AndroidLogoIcon size={20} />
                    )}
                  </a>
                );
              })}
          </div>
        </div>
      </dialog>
    </>
  );
}
