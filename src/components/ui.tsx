import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, AndroidLogoIcon } from "./icons";
import { type Product, formatDate, iconPath, productPath } from "@/lib/data";
import { panorama } from "@/lib/arcade";
import { updateName, type Update } from "@/lib/updates";

export function SectionHeading({
  title,
  text,
  href,
  label,
}: {
  title: string;
  text?: string;
  href?: string;
  label?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {href && (
        <Link className="text-link" href={href}>
          {label}
          <ArrowUpRightIcon size={18} />
        </Link>
      )}
    </div>
  );
}

export function GameCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <article className="game-card">
      <Link
        href={productPath(product)}
        className="game-image-link"
        aria-label={`Discover ${product.name}`}
      >
        <Image
          src={iconPath(product)}
          alt={`${product.name} official artwork`}
          width={800}
          height={800}
          priority={priority}
          className="game-art"
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
        />
        <span className="card-arrow" aria-hidden="true">
          <ArrowUpRightIcon size={23} />
        </span>
      </Link>
      <div className="game-meta">
        <span>{product.genre}</span>
        <span>
          <AndroidLogoIcon size={14} /> Android
        </span>
      </div>
      <h3>
        <Link href={productPath(product)}>{product.name}</Link>
      </h3>
      <p className="game-subtitle">{product.subtitle}</p>
      <p className="game-description">{product.description}</p>
    </article>
  );
}

export function AppCard({ product }: { product: Product }) {
  return (
    <article className="app-card">
      <Link
        href={productPath(product)}
        aria-label={`Discover ${product.name}`}
        className="app-card-top"
      >
        <Image
          src={iconPath(product)}
          alt={`${product.name} icon`}
          width={72}
          height={72}
          className="app-icon"
        />
        <ArrowUpRightIcon size={20} />
      </Link>
      <span className="app-genre">{product.genre}</span>
      <h3>
        <Link href={productPath(product)}>{product.name}</Link>
      </h3>
      <p>{product.description}</p>
      <Link href={productPath(product)} className="app-card-link">
        Discover app <ArrowRightIcon size={16} />
      </Link>
    </article>
  );
}

export function UpdateCard({
  update,
  variant = "grid",
}: {
  update: Update;
  variant?: "grid" | "lead" | "compact";
}) {
  const web = "game" in update;
  const compact = variant === "compact";
  return (
    <article className={`update-card update-${variant}`}>
      <Link href={`/updates/${update.slug}/`} className="update-link">
        <span className="update-image">
          <Image
            src={web ? panorama(update.game) : iconPath(update.product)}
            alt=""
            fill
            sizes={compact ? "160px" : "(max-width: 767px) 100vw, 50vw"}
            className={web ? "web-art" : undefined}
          />
        </span>
        <div className="update-copy">
          <div className="update-meta">
            <span>{updateName(update)}</span>
            <time dateTime={update.date}>{formatDate(update.date)}</time>
          </div>
          <h3>{update.title}</h3>
          {variant === "grid" && <p>{update.summary}</p>}
          {!compact && (
            <span className="update-more">
              {web ? "Read guide" : "Read update"} <ArrowRightIcon size={17} />
            </span>
          )}
        </div>
        {compact && <ArrowUpRightIcon className="update-arrow" size={21} />}
      </Link>
    </article>
  );
}

export function ContactBanner() {
  return (
    <section
      className="contact-banner container"
      aria-labelledby="contact-title"
    >
      <div>
        <span className="eyebrow">Contact</span>
        <h2 id="contact-title">
          Good things start
          <br />
          with a conversation<span>.</span>
        </h2>
        <p>Game feedback, product support, or a big idea. We’re listening.</p>
      </div>
      <Link
        className="round-link"
        href="/contact/"
        aria-label="Contact F7 Developer"
      >
        <ArrowUpRightIcon weight="light" size={56} />
      </Link>
    </section>
  );
}

export function PageIntro({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow?: string;
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="page-intro container">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1>
        {title}
        <span>.</span>
      </h1>
      <p>{text}</p>
      {children}
    </div>
  );
}
