"use client"

import { Expand } from "lucide-react"

import { PreviewImage, type PreviewPath } from "@/components/site/preview-image"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type CalliAppPreviewProps = {
  name: string
  src: PreviewPath
  width: number
  height: number
  description: string
}

function CalliAppPreview({
  name,
  src,
  width,
  height,
  description,
}: CalliAppPreviewProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Enlarge ${name} design preview`}
          className="group relative flex aspect-[3/2] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-muted/50 p-2.5 transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <PreviewImage
            src={src}
            alt={description}
            width={width}
            height={height}
            sizes="(min-width: 1152px) 330px, (min-width: 1024px) calc((100vw - 96px) / 3 - 22px), (min-width: 640px) calc((100vw - 72px) / 2 - 22px), calc(100vw - 70px)"
            className="h-auto w-full rounded-sm border border-black/10 shadow-sm"
          />
          <span
            aria-hidden="true"
            className="absolute right-2 bottom-2 rounded-md border border-border bg-background p-1.5 text-muted-foreground shadow-sm transition-colors group-hover:text-foreground"
          >
            <Expand className="size-3.5" />
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-6xl gap-3 overflow-auto p-4 motion-reduce:animate-none sm:max-w-6xl sm:p-6">
        <div className="pr-10">
          <DialogTitle>{name}</DialogTitle>
          <DialogDescription className="mt-2">
            Calli design preview with example content.
          </DialogDescription>
        </div>
        <PreviewImage
          src={src}
          alt={description}
          width={width}
          height={height}
          sizes="(min-width: 1184px) 1104px, (min-width: 640px) calc(100vw - 80px), calc(100vw - 64px)"
          loading="eager"
          className="h-auto max-h-[72svh] w-full rounded-lg object-contain"
        />
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          className="w-fit rounded-sm text-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          View full-size image
        </a>
      </DialogContent>
    </Dialog>
  )
}

export { CalliAppPreview }
