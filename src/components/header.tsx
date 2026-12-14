"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SearchGames, type StoreEntry } from "./arcade/search";
import {
  ArrowUpRightIcon,
  GooglePlayLogoIcon,
  ListIcon,
  XIcon,
} from "@/components/icons";

const navigation = [
  ["Home", "/"],
  ["Games", "/games/"],
  ["Apps & Tools", "/products/?category=Apps"],
  ["Discover", "/discover/"],
  ["Studio", "/studio/"],
  ["Updates", "/updates/"],
  ["Contact", "/contact/"],
];

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={`brand${footer ? " brand-footer" : ""}`}
      href="/"
      aria-label="F7 Developer home"
    >
      <svg
        width="52"
        height="34"
        viewBox="0 0 57 36"
        aria-hidden="true"
        fill="currentColor"
      >
        <path d="M9 0H34L31 8H17L16 13H29L26 21H14L10 36H0ZM36 0H57L55 8L34 36H22L44 8H33Z" />
      </svg>
      <span className="wordmark">Developer</span>
    </Link>
  );
}

export function Header({
  android,
  storeUrl,
}: {
  android: StoreEntry[];
  storeUrl: string;
}) {
  const pathname = usePathname();
  const active = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname.startsWith(href.split("?")[0]) ||
        (href === "/games/" && pathname.startsWith("/play/"));
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const links = menuRef.current?.querySelectorAll<HTMLAnchorElement>("a");
    links?.[0]?.focus();
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (e.key === "Tab" && links?.length) {
        const first = links[0];
        const last = links[links.length - 1];
        if (
          e.shiftKey &&
          (document.activeElement === first ||
            document.activeElement === menuButton.current)
        ) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          menuButton.current?.focus();
        }
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav aria-label="Main navigation" className="desktop-nav">
          {navigation.slice(0, 5).map(([label, href]) => (
            <Link
              key={href}
              className={active(href) ? "active" : ""}
              aria-current={active(href) ? "page" : undefined}
              href={href}
            >
              {label}
            </Link>
          ))}
        </nav>
        <SearchGames android={android} />
        <a
          className="store-link"
          href={storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="F7 Developer on Google Play"
        >
          <GooglePlayLogoIcon weight="fill" size={19} />
          Google Play
          <ArrowUpRightIcon size={15} weight="bold" />
        </a>
        <button
          ref={menuButton}
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <XIcon size={24} /> : <ListIcon size={24} />}
        </button>
      </div>
      {open && (
        <nav
          ref={menuRef}
          id="mobile-menu"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {navigation.map(([label, href], i) => (
            <Link
              key={href}
              href={href}
              aria-current={active(href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="mobile-index">0{i + 1}</span>
              {label}
              <ArrowUpRightIcon size={24} />
            </Link>
          ))}
          <p>Small Studio. Big Ideas.</p>
        </nav>
      )}
    </header>
  );
}
