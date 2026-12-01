import { cn } from "@/lib/utils"
import { House, Monitor, Smartphone, Tablet, Watch } from "lucide-react"

import { CalliDesktop } from "@/components/site/calli-desktop"
import {
  PreviewImage,
  devicePreviewSizes,
} from "@/components/site/preview-image"
import { Container, SectionHeading } from "@/components/site/primitives"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const desktop = {
  id: "desktop",
  name: "Desktop",
  icon: Monitor,
  detail: "A left-edge dock keeps your apps and system controls within reach.",
}

const devices = [
  {
    id: "tablet",
    src: "/previews/devices/tablet-iris-light.webp",
    name: "Tablet",
    icon: Tablet,
    width: 2048,
    height: 1536,
    bezel: "rounded-[2.7%/3.6%]",
    detail:
      "A tablet concept with an open note, a browsable sidebar, and the dock at the bottom.",
    alt: "Calli Notes on a tablet, with a selected harbour survey note, a checklist, and a bottom dock.",
  },
  {
    id: "phone",
    src: "/previews/devices/phone.webp",
    name: "Phone",
    icon: Smartphone,
    width: 780,
    height: 1688,
    bezel: "rounded-[11.3%/5.2%]",
    detail:
      "The lock screen puts the time and recent notifications front and center.",
    alt: "Calli phone lock screen with the time and two notifications.",
  },
  {
    id: "watch",
    src: "/previews/devices/watch-iris-light.webp",
    name: "Watch",
    icon: Watch,
    width: 396,
    height: 484,
    bezel: "rounded-[28.3%/23.1%]",
    detail:
      "The watch face shows the weather, battery and what’s next at a glance.",
    alt: "Calli watch face with the time, temperature, battery and next event.",
  },
  {
    id: "hub",
    src: "/previews/devices/hub.webp",
    name: "Hub",
    icon: House,
    width: 1596,
    height: 956,
    bezel: "rounded-lg",
    detail:
      "The home panel brings room controls and everyday shortcuts together.",
    alt: "Calli Hub home showing the weather and controls for lights, temperature and sound.",
  },
] as const

export function Devices() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-y border-border/70 bg-card/55 py-16 sm:py-24"
    >
      <Container className="max-w-7xl">
        <SectionHeading
          title="Calli across devices"
          description="Explore design previews for screens you work on, carry, wear, or keep at home."
        />
        <Tabs defaultValue="hub" className="mt-8 gap-0">
          <TabsList
            aria-label="Device previews"
            className="grid w-full grid-cols-3 justify-start gap-1 rounded-xl border border-border bg-muted p-1 group-data-horizontal/tabs:h-auto sm:grid-cols-5 sm:rounded-full"
          >
            {[desktop, ...devices].map(({ id, name, icon: Icon }) => (
              <TabsTrigger
                key={id}
                value={id}
                className="min-h-10 min-w-0 rounded-lg px-2 text-sm text-muted-foreground sm:rounded-full data-active:bg-tint-surface data-active:text-tint-ink dark:data-active:bg-tint-surface dark:data-active:text-tint-ink"
              >
                <Icon aria-hidden />
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent
            value={desktop.id}
            className="mt-3 rounded-2xl focus-visible:ring-2 focus-visible:ring-ring"
          >
            <DeviceStage detail={desktop.detail}>
              <CalliDesktop className="max-h-full w-auto max-w-full border border-border shadow-lg" />
            </DeviceStage>
          </TabsContent>
          {devices.map(({ id, src, width, height, alt, detail, bezel }) => (
            <TabsContent
              key={id}
              value={id}
              className="mt-3 rounded-2xl focus-visible:ring-2 focus-visible:ring-ring"
            >
              <DeviceStage detail={detail}>
                <PreviewImage
                  src={src}
                  width={width}
                  height={height}
                  sizes={devicePreviewSizes(width, height)}
                  includeOriginal={id === "watch"}
                  alt={alt}
                  className={cn(
                    "max-h-full w-auto max-w-full object-contain shadow-lg",
                    bezel
                  )}
                />
              </DeviceStage>
            </TabsContent>
          ))}
        </Tabs>
      </Container>
    </section>
  )
}

function DeviceStage({
  children,
  detail,
}: {
  children: React.ReactNode
  detail: string
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex h-[min(88vw,22rem)] items-center justify-center bg-linear-to-br from-tint-surface/65 to-secondary/35 p-3 sm:h-[27rem] sm:p-5">
        {children}
      </div>
      <figcaption className="border-t border-border px-4 py-3.5 text-sm text-muted-foreground sm:px-6">
        {detail}
      </figcaption>
    </figure>
  )
}
