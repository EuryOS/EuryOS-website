import Image from "next/image"

function CalliDesktop() {
  return (
    <figure>
      <picture className="block overflow-hidden rounded-xl border border-border bg-muted shadow-xl shadow-black/10 sm:rounded-2xl">
        <source
          media="(width < 40rem)"
          srcSet="/previews/calli-dash-compact.webp"
          width={960}
          height={990}
        />
        <Image
          src="/previews/calli-dash.webp"
          alt="Calli’s Dash with Quick settings over the Facets wallpaper"
          width={1920}
          height={1200}
          loading="eager"
          fetchPriority="high"
          className="block h-auto w-full"
        />
      </picture>
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">
        Calli Dash · desktop design preview
      </figcaption>
    </figure>
  )
}

export { CalliDesktop }
