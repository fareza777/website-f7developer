"use client";

import { useState } from "react";
import Image from "next/image";
import { PlayIcon } from "@/components/icons";

export function GamePreview({
  slug,
  title,
  cover,
}: {
  slug: string;
  title: string;
  cover: string;
}) {
  const [playing, setPlaying] = useState(false);
  const folder = `/images/arcade/${slug}`;
  const narrow = "(max-width: 560px)";
  const label = `${title} gameplay preview`;
  return (
    <figure className="release-preview">
      {playing ? (
        <video controls autoPlay muted playsInline aria-label={label}>
          <source
            media={narrow}
            src={`${folder}/portrait.mp4`}
            type="video/mp4"
          />
          <source src={`${folder}/landscape.mp4`} type="video/mp4" />
        </video>
      ) : (
        <button
          type="button"
          aria-label={`Watch ${label}`}
          onClick={() => setPlaying(true)}
        >
          <picture>
            <source media={narrow} srcSet={`${folder}/portrait.webp`} />
            <Image src={cover} alt="" width={1200} height={675} />
          </picture>
          <span>
            <PlayIcon weight="fill" size={18} /> Watch gameplay
          </span>
        </button>
      )}
      <figcaption>19 seconds · No sound</figcaption>
    </figure>
  );
}
