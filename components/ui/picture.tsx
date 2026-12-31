import { existsSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties, ImgHTMLAttributes } from "react";
import { person } from "@/data/portfolio";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

/*
 * Pictures are plain <img> elements: they are already sized and compressed in
 * /public (see README → Images), so the browser needs no script for them.
 */

type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & {
  src: string;
  alt: string;
  /** Loads at once, ahead of other pictures: for the first screen only. */
  priority?: boolean;
};

export function Img({ priority = false, ...props }: ImgProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- see above; `alt` is required by ImgProps
    <img
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      {...(priority ? { fetchPriority: "high" as const } : {})}
      {...props}
    />
  );
}

/** An app's icon. The name is beside it, so the picture itself is silent. */
export function AppIcon({
  src,
  size = 48,
  className,
}: {
  src: string;
  size?: number;
  className?: string;
}) {
  return <Img src={src} alt="" width={size} height={size} className={cn("app-icon", className)} />;
}

const inPublic = (path: string) => existsSync(join(process.cwd(), "public", path));

/** The AVIF copies that `npm run images` made of a cover, smallest first. */
function avifCopies(src: string) {
  return [768, 1400]
    .map((width) => ({ width, src: src.replace(/\.webp$/, `-${width}.avif`) }))
    .filter((copy) => inPublic(copy.src));
}

interface CoverProps {
  image: ImageAsset;
  /** How wide the picture is shown, as in the `sizes` attribute. */
  sizes: string;
  priority?: boolean;
  /** In lists the product's name is beside the cover, so it stays silent. */
  silent?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** A product cover: a small modern file where the browser can read one. */
export function Cover({ image, sizes, priority, silent = false, className, style }: CoverProps) {
  const copies = avifCopies(image.src);
  return (
    <picture>
      {copies.length ? (
        <source
          type="image/avif"
          srcSet={copies.map((copy) => `${copy.src} ${copy.width}w`).join(", ")}
          sizes={sizes}
        />
      ) : null}
      <Img
        src={image.src}
        alt={silent ? "" : image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        className={cn("cover", className)}
        style={style}
      />
    </picture>
  );
}

const portraitWidths = [448, 688, 880];
const portraitSet = (type: "avif" | "webp") =>
  portraitWidths
    .map((width) => `/images/portrait/shahriar-ahmed-${width}.${type} ${width}w`)
    .join(", ");

/** The portrait without its background, rising out of a marigold well. */
export function PortraitDisc({
  sizes,
  priority,
  className,
}: {
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("disc", className)}>
      <div className="disc-photo">
        <picture>
          <source type="image/avif" srcSet={portraitSet("avif")} sizes={sizes} />
          <Img
            src="/images/portrait/shahriar-ahmed-880.webp"
            srcSet={portraitSet("webp")}
            sizes={sizes}
            alt={person.portrait.alt}
            width={880}
            height={880}
            priority={priority}
          />
        </picture>
      </div>
    </div>
  );
}
