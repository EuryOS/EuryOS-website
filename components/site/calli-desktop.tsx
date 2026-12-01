import {
  PreviewImage,
  devicePreviewSizes,
} from "@/components/site/preview-image"
import { cn } from "@/lib/utils"

const width = 2160
const height = 1360
const heroSizes =
  "(min-width: 1280px) 728px, (min-width: 1024px) calc(63vw - 79px), (min-width: 640px) calc(100vw - 66px), calc(100vw - 62px)"

export function CalliDesktop({
  hero = false,
  className,
}: {
  hero?: boolean
  className?: string
}) {
  return (
    <PreviewImage
      src="/previews/devices/desktop-iris-light.webp"
      darkSrc="/previews/devices/desktop-iris-dark.webp"
      alt="Calli desktop with a left-edge dock and overlapping Notes and Files windows."
      width={width}
      height={height}
      sizes={hero ? heroSizes : devicePreviewSizes(width, height)}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : undefined}
      className={cn("block h-auto w-full rounded-xl", className)}
    />
  )
}
