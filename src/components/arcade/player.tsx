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
import { Favorite, recordPlay } from "./library";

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

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    // The document load event can arrive before hydration or before the game boots.
    // Wait for this game's real start control and the canvas initialized by Three.js.
    const startedAt = Date.now();
    function played() {
      recordPlay(game.slug);
    }
    let startButton: HTMLElement | null = null;
    const interval = window.setInterval(() => {
      const current = el.contentDocument;
      const button = current?.querySelector<HTMLElement>(game.start);
      const canvas = current?.querySelector<HTMLCanvasElement>(
        "canvas[data-engine]",
      );
      if (
        current &&
        button?.getClientRects().length &&
        canvas?.width &&
        canvas.height
      ) {
        startButton = button;
        button.addEventListener("pointerdown", played, {
          once: true,
          capture: true,
        });
        button.addEventListener("click", played, {
          once: true,
          capture: true,
        });
        setStatus("ready");
        window.clearInterval(interval);
      } else if (
        Date.now() - startedAt > 30000 ||
        current?.title.includes("404")
      ) {
        setStatus("failed");
        window.clearInterval(interval);
      }
    }, 150);
    return () => {
      window.clearInterval(interval);
      startButton?.removeEventListener("pointerdown", played, true);
      startButton?.removeEventListener("click", played, true);
    };
  }, [game.slug, game.start, retry]);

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
        <iframe
          key={retry}
          ref={frame}
          src={`/arcade/${game.slug}/`}
          title={game.name}
          allow="fullscreen; autoplay; gamepad"
          allowFullScreen
          tabIndex={status === "ready" ? 0 : -1}
          onError={() => setStatus("failed")}
        />
        {status !== "ready" && (
          <div className="loading-game" role="status">
            <Image src={panorama(game)} fill sizes="100vw" alt="" priority />
            {status === "loading" ? (
              <strong>Loading {game.name}…</strong>
            ) : (
              <div>
                <strong>Game couldn’t start</strong>
                <p>
                  Check your connection and use a browser with WebGL 2 enabled.
                </p>
                <button
                  className="play-now"
                  onClick={() => {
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
