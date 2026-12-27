"use client";

import { useRef, useState } from "react";
import type { PortfolioImage } from "@/lib/content";

export default function GalleryVideo({ src, poster }: { src: string; poster: PortfolioImage }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    const player = video.current;
    if (!player) return;
    setStarted(true);
    void player.play().catch(() => {
      // Native controls let the viewer retry if the browser denies playback.
    });
  }

  return (
    <figure className="gallery-video">
      <video ref={video} src={src} poster={poster.src} width={poster.width} height={poster.height}
        aria-label={poster.alt} playsInline preload="none" controls={started} />
      {!started && (
        <button type="button" onClick={play} aria-label={poster.alt + " 재생"}>
          <span aria-hidden="true">▶</span>
        </button>
      )}
    </figure>
  );
}
