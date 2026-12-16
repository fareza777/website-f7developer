"use client";

import { useId, useSyncExternalStore } from "react";
import {
  ArrowClockwiseIcon,
  HeartIcon,
  SpinnerGapIcon,
} from "@/components/icons";
import { webGames, type WebGame } from "@/lib/arcade";

type Score = { total: number; liked: boolean; latest: number };
type Counts = Record<string, Score>;
type LikesState = {
  stats: Counts | null;
  busy: string;
  error: string;
  errorTarget?: string;
};
const initial: LikesState = { stats: null, busy: "", error: "" };
const listeners = new Set<() => void>();
const voterKey = "f7:voter";
const signal = "f7:like-changed";
let state = initial;
let synced = 0;
let stale = false;
function update(next: LikesState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function voter(create: boolean) {
  try {
    const stored = localStorage.getItem(voterKey);
    if (stored || !create) return stored;
    const token = crypto.randomUUID();
    localStorage.setItem(voterKey, token);
    return token;
  } catch {
    return null;
  }
}

// One request covers every visible card, the hero and the game player.
// Serialize changes so a late snapshot can't erase a newer response.
async function sync(slug = "", target?: string) {
  if (state.busy) return;
  const id = voter(!!slug);
  if (slug && !id) {
    update({
      ...state,
      error: "Allow browser storage to like a game.",
      errorTarget: target,
    });
    return;
  }
  const remove = !!state.stats?.[slug]?.liked;
  update({ ...state, busy: slug || "read", error: "" });
  try {
    const response = await fetch("/api/likes" + (slug ? "/" + slug : ""), {
      method: slug ? (remove ? "DELETE" : "PUT") : "GET",
      headers: id ? { "X-F7-Voter": id } : {},
      cache: "no-store",
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) throw Error(String(response.status));
    const { stats } = (await response.json()) as { stats: Counts };
    if (!stats || typeof stats !== "object") throw Error("Invalid counts");
    synced = Date.now();
    update({ stats, busy: "", error: "" });
    if (slug) {
      try {
        localStorage.setItem(signal, String(synced));
      } catch {
        /* Other tabs refresh on navigation. */
      }
    }
  } catch (error) {
    update({
      ...state,
      busy: "",
      errorTarget: target,
      error:
        error instanceof Error && error.message === "429"
          ? "Too many changes. Try again in a minute."
          : slug
            ? "Couldn’t confirm your like. Refresh to check."
            : "Likes unavailable. Try again.",
    });
  } finally {
    if (stale) {
      stale = false;
      void sync();
    }
  }
}

function invalidate() {
  if (state.busy) stale = true;
  else void sync();
}
function onStorage(event: StorageEvent) {
  if (event.key === signal || event.key === null) invalidate();
}
function onRestore(event: PageTransitionEvent) {
  if (event.persisted) invalidate();
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", onRestore);
    if (Date.now() - synced > 60000) void sync();
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", onRestore);
    }
  };
}
const current = () => state;
export function useLikes() {
  return useSyncExternalStore(subscribe, current, () => initial);
}

export function Like({ game }: { game: WebGame }) {
  const { stats, busy, error, errorTarget } = useLikes();
  const id = useId();
  const score = stats?.[game.slug];
  const total = stats ? (score?.total ?? 0) : null;
  const active = !!score?.liked;
  const action = error
    ? "Refresh likes"
    : (active ? "Unlike " : "Like ") + game.name;
  const count =
    total === null ? "" : total + (total === 1 ? " like" : " likes");
  return (
    <span className="like-wrap">
      <button
        type="button"
        className="game-like"
        disabled={!!busy || (!stats && !error)}
        aria-label={action + (count ? ", " + count : "")}
        aria-pressed={active}
        title={error || action}
        onClick={() => void sync(error ? "" : game.slug, id)}
      >
        {busy === game.slug ? (
          <SpinnerGapIcon className="like-spin" size={20} />
        ) : error ? (
          <ArrowClockwiseIcon size={20} />
        ) : (
          <HeartIcon size={20} weight={active ? "fill" : "bold"} />
        )}
        <span>
          {total === null
            ? "–"
            : total < 1000
              ? total
              : Intl.NumberFormat("en", {
                  notation: "compact",
                  maximumFractionDigits: 1,
                }).format(total)}
        </span>
      </button>
      {errorTarget === id && error && (
        <span className="like-error" role="alert">
          {error}
        </span>
      )}
    </span>
  );
}

export function LikeSummary() {
  const { stats, busy, error } = useLikes();
  const entries = webGames.filter((game) => stats?.[game.slug]?.total);
  const total = entries.reduce(
    (sum, game) => sum + (stats?.[game.slug]?.total ?? 0),
    0,
  );
  const last = entries.sort(
    (a, b) => (stats?.[b.slug]?.latest ?? 0) - (stats?.[a.slug]?.latest ?? 0),
  )[0];
  const time = last && stats?.[last.slug]?.latest;
  return (
    <div className="like-summary">
      <div role="status">
        <strong>
          <HeartIcon weight="fill" size={19} />{" "}
          {stats ? total.toLocaleString("en") : "–"}{" "}
          {total === 1 ? "like" : "likes"}
        </strong>
        <span>
          {error ||
            (!stats ? (
              "Loading community likes…"
            ) : time ? (
              <>
                Latest like · {last.name.split(":")[0]} ·{" "}
                <time dateTime={new Date(time).toISOString()}>
                  {new Date(time).toLocaleString("en", {
                    month: "short",
                    day: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </time>
              </>
            ) : (
              "Tap a heart to give a game its first like."
            ))}
        </span>
      </div>
      <button
        type="button"
        disabled={!!busy}
        onClick={() => void sync()}
        aria-label="Refresh like counts"
      >
        <ArrowClockwiseIcon size={18} className={busy ? "like-spin" : ""} />{" "}
        Refresh
      </button>
    </div>
  );
}
