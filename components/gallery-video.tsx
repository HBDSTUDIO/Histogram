import type { PortfolioImage } from "@/lib/content";

export default function GalleryVideo({ src, poster }: { src: string; poster: PortfolioImage }) {
  return (
    <figure className="gallery-video">
      <video src={src} poster={poster.src} width={poster.width} height={poster.height}
        aria-label={poster.alt} autoPlay muted loop playsInline />
    </figure>
  );
}
