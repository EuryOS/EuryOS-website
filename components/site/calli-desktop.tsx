"use client"

import Image from "next/image"
import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"

import { useCalliAccent } from "@/components/site/use-calli-accent"
import { cn } from "@/lib/utils"

const noopSubscribe = () => () => {}

export function CalliDesktop({
  hero = false,
  className,
}: {
  hero?: boolean
  className?: string
}) {
  const accent = useCalliAccent()
  const { resolvedTheme } = useTheme()
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  )
  const scheme = mounted && resolvedTheme === "dark" ? "dark" : "light"

  return (
    <Image
      src={`/previews/devices/desktop-${accent}-${scheme}.webp`}
      alt="Calli desktop with a left-edge dock and overlapping Notes and Files windows."
      width={2160}
      height={1360}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : undefined}
      className={cn("block h-auto w-full rounded-xl", className)}
    />
  )
}
