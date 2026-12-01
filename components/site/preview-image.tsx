import Image from "next/image"

import previewWidths from "@/lib/calli-preview-widths.json"

export type PreviewPath = keyof typeof previewWidths

function previewSourceSet(
  src: PreviewPath,
  originalWidth: number,
  includeOriginal: boolean
) {
  const variants = previewWidths[src].map(
    (width) => `${src.replace(/\.webp$/, `-${width}w.webp`)} ${width}w`
  )
  if (includeOriginal) variants.push(`${src} ${originalWidth}w`)
  return variants.join(", ")
}

type PreviewImageProps = {
  src: PreviewPath
  darkSrc?: PreviewPath
  width: number
  height: number
  alt: string
  sizes: string
  className?: string
  loading?: "eager" | "lazy"
  fetchPriority?: "high"
  includeOriginal?: boolean
}

export function PreviewImage({
  src,
  darkSrc,
  width,
  height,
  alt,
  sizes,
  className,
  loading = "lazy",
  fetchPriority,
  includeOriginal = false,
}: PreviewImageProps) {
  return (
    <picture className="contents">
      {darkSrc ? (
        <source
          media="(prefers-color-scheme: dark)"
          sizes={sizes}
          srcSet={previewSourceSet(darkSrc, width, includeOriginal)}
        />
      ) : null}
      <source
        sizes={sizes}
        srcSet={previewSourceSet(src, width, includeOriginal)}
      />
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        className={className}
      />
    </picture>
  )
}

// The gallery stage caps images by both its frame width and its padded height.
export function devicePreviewSizes(width: number, height: number) {
  const ratio = width / height
  const wide = Math.round(392 * ratio)
  const compact = Math.round(328 * ratio)
  return `(min-width: 640px) min(calc(100vw - 90px), ${wide}px), min(calc(100vw - 74px), calc(${(88 * ratio).toFixed(2)}vw - ${(24 * ratio).toFixed(2)}px), ${compact}px)`
}
