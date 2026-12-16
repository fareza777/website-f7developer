"use client";

import { useSyncExternalStore } from "react";
import { BookmarkSimpleIcon } from "@/components/icons";
import { webGames, type WebGame } from "@/lib/arcade";

type Shelf = "favorites" | "recent";
const volatile = new Map<string, string>();
const changed = "f7:library";

// Static HTML cannot read this browser's library or respond to a filter tap.
const subscribeToHydration = () => () => {};
export function useLibraryReady() {
  return useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );
}

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(changed, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(changed, listener);
  };
}

function read(key: Shelf) {
  try {
    return volatile.get(key) ?? localStorage.getItem("f7:" + key) ?? "";
  } catch {
    return volatile.get(key) ?? "";
  }
}

function write(key: Shelf, slugs: string[]) {
  const value = slugs.join(",");
  try {
    localStorage.setItem("f7:" + key, value);
    volatile.delete(key);
  } catch {
    volatile.set(key, value);
  }
  window.dispatchEvent(new Event(changed));
}

export function recordPlay(slug: string) {
  const previous = read("recent")
    .split(",")
    .filter((id) => id && id !== slug);
  write("recent", [slug, ...previous].slice(0, 12));
}

export function useShelf(key: Shelf) {
  const ids = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => "",
  );
  return ids
    .split(",")
    .flatMap((id) => webGames.filter((game) => game.slug === id));
}

export function Favorite({ game }: { game: WebGame }) {
  const ready = useLibraryReady();
  const favorites = useShelf("favorites");
  const active = favorites.some((item) => item.slug === game.slug);
  const label = active
    ? `Remove ${game.name} from favorites`
    : `Add ${game.name} to favorites`;
  function toggle() {
    const ids = favorites.map((g) => g.slug);
    write(
      "favorites",
      active ? ids.filter((id) => id !== game.slug) : [game.slug, ...ids],
    );
  }
  return (
    <button
      type="button"
      disabled={!ready}
      className="round-control favorite"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={toggle}
    >
      <BookmarkSimpleIcon size={23} weight={active ? "fill" : "bold"} />
    </button>
  );
}
