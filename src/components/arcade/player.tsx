"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeftIcon,
  ArrowsInSimpleIcon,
  ArrowsOutSimpleIcon,
  ArrowClockwiseIcon,
  LinkSimpleIcon,
  CheckIcon,
} from "@/components/icons";
import { type WebGame, panorama, playPath } from "@/lib/arcade";
import { Favorite, recordPlay, useLibraryReady } from "./library";

export function Player({ game }: { game: WebGame }) {
  const player = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  const [retry, setRetry] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [progress, setProgress] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const hydrated = useLibraryReady();
  // Avoid downloading large desktop games on a phone without explicit intent.
  const launch =
    !!game.touch ||
    confirmed ||
    (hydrated && !window.matchMedia("(pointer: coarse)").matches);

  useEffect(() => {
    const el = frame.current;
    const container = el?.parentElement;
    if (!el || !container || !game.desktop || !launch) return;
    // Desktop builds use fixed-width sidebars. Preserve their layout on small screens.
    const observer = new ResizeObserver(
      ([
        {
          contentRect: { width, height },
        },
      ]) => {
        if (!width || !height) return;
        const scale = Math.min(1, width / 1152, height / 600);
        el.style.width = `${width / scale}px`;
        el.style.height = `${Math.min(height / scale, Math.max(900, height))}px`;
        el.style.transform = `translate(-50%, -50%) scale(${scale})`;
      },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [game.desktop, launch, retry]);

  useEffect(() => {
    const el = frame.current;
    if (!el || !launch) return;
    const startedAt = Date.now();
    const events = new AbortController();
    function played() {
      recordPlay(game.slug);
      events.abort();
    }
    const interval = window.setInterval(() => {
      const current = el.contentDocument;
      const button = current?.querySelector<HTMLElement>(game.start);
      const canvas = current?.querySelector<HTMLCanvasElement>(
        "canvas[data-engine]",
      );
      const ready = game.ready
        ? current?.querySelector(game.ready)?.getClientRects().length
        : button?.getClientRects().length && canvas?.width && canvas.height;
      const message = current?.getElementById("bootStatus")?.textContent;
      if (message) setProgress(message);
      if (current && button && ready) {
        const target = game.directInput ? current : button;
        const options = { capture: true, signal: events.signal };
        target.addEventListener("pointerdown", played, options);
        target.addEventListener("click", played, options);
        if (game.directInput) {
          current.addEventListener("keydown", played, options);
        }
        setStatus("ready");
        window.clearInterval(interval);
      } else if (
        Date.now() - startedAt > (game.ready ? 120000 : 30000) ||
        current?.body?.classList.contains("error") ||
        current?.title.includes("404")
      ) {
        setStatus("failed");
        window.clearInterval(interval);
      }
    }, 150);
    return () => {
      window.clearInterval(interval);
      events.abort();
    };
  }, [game.slug, game.start, game.ready, game.directInput, launch, retry]);

  useEffect(() => {
    function changed() {
      setExpanded(document.fullscreenElement === player.current);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && !document.fullscreenElement)
        setExpanded(false);
    }
    const doc = frame.current?.contentDocument;
    doc?.addEventListener("keydown", escape);
    document.addEventListener("keydown", escape);
    document.addEventListener("fullscreenchange", changed);
    return () => {
      doc?.removeEventListener("keydown", escape);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("fullscreenchange", changed);
    };
  }, [status]);

  async function fullscreen() {
    if (expanded) {
      try {
        if (document.fullscreenElement === player.current)
          await document.exitFullscreen();
      } finally {
        setExpanded(false);
      }
    } else {
      setExpanded(true);
      try {
        await player.current?.requestFullscreen?.({ navigationUI: "hide" });
      } catch {
        /* Use the viewport layout on iOS and restricted embeds. */
      }
      frame.current?.focus({ preventScroll: true });
    }
  }

  async function share() {
    const url = new URL(playPath(game), location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setFeedback("Link copied");
      window.setTimeout(() => setFeedback(""), 2200);
    } catch {
      setShareUrl(url);
    }
  }

  return (
    <div ref={player} className={`player${expanded ? " expanded" : ""}`}>
      <div className="game-window">
        {launch && (
          <iframe
            key={retry}
            className={game.desktop ? "desktop-frame" : undefined}
            ref={frame}
            src={`/arcade/${game.slug}/`}
            title={game.name}
            allow="fullscreen; autoplay; gamepad"
            allowFullScreen
            tabIndex={status === "ready" ? 0 : -1}
            onError={() => setStatus("failed")}
          />
        )}
        {status !== "ready" && (
          <div className="loading-game" role="status">
            <Image src={panorama(game)} fill sizes="100vw" alt="" priority />
            {!launch && hydrated ? (
              <div>
                <strong>Best on desktop</strong>
                <p>{game.desktop}</p>
                <button className="play-now" onClick={() => setConfirmed(true)}>
                  Open anyway
                </button>
              </div>
            ) : status === "loading" ? (
              <strong>{progress || `Loading ${game.name}…`}</strong>
            ) : (
              <div>
                <strong>Game couldn’t start</strong>
                <p>
                  Check your connection and use a browser with WebGL 2 enabled.
                </p>
                <button
                  className="play-now"
                  onClick={() => {
                    setProgress("");
                    setStatus("loading");
                    setRetry((r) => r + 1);
                  }}
                >
                  <ArrowClockwiseIcon />
                  Try again
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="player-tools">
        <a
          className="player-back"
          href="/#web-games"
          aria-label="Back to web games"
        >
          <ArrowLeftIcon size={22} weight="bold" />
        </a>
        <h1>{game.name}</h1>
        <Favorite game={game} />
        <button
          className="round-control"
          aria-label="Copy game link"
          title="Copy game link"
          onClick={share}
        >
          {feedback ? <CheckIcon size={22} /> : <LinkSimpleIcon size={22} />}
        </button>
        <span role="status" className="copy-state">
          {feedback}
        </span>
        {shareUrl && (
          <input
            aria-label="Game link"
            readOnly
            onFocus={(e) => e.target.select()}
            value={shareUrl}
          />
        )}
        <button
          className="round-control fullscreen-toggle"
          aria-label={expanded ? "Exit fullscreen" : "Fullscreen"}
          title={expanded ? "Exit fullscreen" : "Fullscreen"}
          onClick={fullscreen}
        >
          {expanded ? (
            <ArrowsInSimpleIcon size={23} />
          ) : (
            <ArrowsOutSimpleIcon size={23} />
          )}
        </button>
      </div>
    </div>
  );
}
