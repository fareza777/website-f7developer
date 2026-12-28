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
import { Like } from "./likes";

export function Player({ game }: { game: WebGame }) {
  const player = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const wasExpanded = useRef(false);
  const titleEnd = game.name.indexOf(":");
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  const [retry, setRetry] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [progress, setProgress] = useState("");
  const [fraction, setFraction] = useState<number>();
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
      // Tapping Play can scroll the phone page while the game menu closes.
      // Realign once on entry so the pause and fullscreen buttons stay visible.
      if (
        game.slug === "mawtide" &&
        window.matchMedia("(pointer: coarse)").matches
      ) {
        player.current?.scrollIntoView({
          block: "nearest",
          behavior: "instant",
        });
      }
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
      if (game.loadingBar) {
        const bar = current?.querySelector<HTMLElement>(game.loadingBar);
        if (bar) {
          const value = bar.style.width.endsWith("%")
            ? parseFloat(bar.style.width) / 100
            : parseFloat(bar.style.getPropertyValue("--p"));
          if (Number.isFinite(value))
            setFraction(Math.min(1, Math.max(0, value)));
        }
      }
      // Three.js can tag its canvas before the WebGL context has been created.
      if (
        current?.body?.classList.contains("error") ||
        current?.documentElement.hasAttribute("data-boot-error") ||
        current?.title.includes("404")
      ) {
        setStatus("failed");
        window.clearInterval(interval);
      } else if (current && button && ready) {
        const hud = game.playing;
        if (hud) {
          // Menus can replace their buttons or launch directly from a level picker.
          const observer = new MutationObserver(() => {
            if (current.querySelector(hud)) played();
          });
          observer.observe(current.body, {
            childList: true,
            subtree: true,
            attributeFilter: ["class", "hidden"],
          });
          events.signal.addEventListener("abort", () => observer.disconnect());
        } else {
          const target = game.directInput ? current : button;
          const options = { capture: true, signal: events.signal };
          target.addEventListener("pointerdown", played, options);
          target.addEventListener("click", played, options);
          if (game.directInput)
            current.addEventListener("keydown", played, options);
        }
        setStatus("ready");
        window.clearInterval(interval);
      } else if (
        Date.now() - startedAt >
        (game.ready || game.loadingBar ? 120000 : 30000)
      ) {
        setStatus("failed");
        window.clearInterval(interval);
      }
    }, 150);
    return () => {
      window.clearInterval(interval);
      events.abort();
    };
  }, [
    game.slug,
    game.start,
    game.playing,
    game.ready,
    game.directInput,
    game.loadingBar,
    launch,
    retry,
  ]);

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

  useEffect(() => {
    const exiting = wasExpanded.current && !expanded;
    wasExpanded.current = expanded;
    if (!exiting || !window.matchMedia("(pointer: coarse)").matches) return;
    // A phone can restore a scroll offset from its previous orientation when
    // the native fullscreen surface closes. Keep the controls in view.
    const id = requestAnimationFrame(() => {
      player.current?.scrollIntoView({ block: "start", behavior: "instant" });
    });
    return () => cancelAnimationFrame(id);
  }, [expanded]);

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
    }
    frame.current?.focus({ preventScroll: true });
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
              <div>
                <strong>{progress || `Loading ${game.name}…`}</strong>
                <progress aria-label="Loading game" max={1} value={fraction} />
              </div>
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
                    setFraction(undefined);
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
        <h1 aria-label={game.name}>
          {titleEnd < 0 ? game.name : game.name.slice(0, titleEnd)}
          {titleEnd >= 0 && <span>{game.name.slice(titleEnd)}</span>}
        </h1>
        {game.pointerHint && (
          <span className="pointer-hint">{game.pointerHint}</span>
        )}
        <Like game={game} />
        <Favorite game={game} />
        <button
          className="round-control copy-link"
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
