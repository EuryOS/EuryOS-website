"use client"

import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useId, useSyncExternalStore } from "react"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  setCalliAccent,
  useCalliAccent,
} from "@/components/site/use-calli-accent"
import { calliAccents } from "@/lib/calli-appearance"

const schemes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const

const noopSubscribe = () => () => {}

export function AppearanceMenu() {
  const accent = useCalliAccent()
  const { theme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  )
  const title = useId()
  const accentGroup = useId()
  const schemeGroup = useId()
  const current = calliAccents.find(({ id }) => id === accent)!

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="secondary"
          className="h-10 gap-2 rounded-full px-3.5"
          aria-label="Appearance"
        >
          <span
            aria-hidden
            className="size-3.5 rounded-full border border-foreground/15 bg-primary"
          />
          <span>Appearance</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={10}
        aria-labelledby={title}
        className="w-[min(19rem,calc(100vw-1.5rem))] rounded-2xl border border-border p-4 motion-reduce:animate-none"
      >
        <h2 id={title} className="text-base font-semibold">
          Appearance
        </h2>
        <fieldset>
          <legend className="mb-2 text-sm text-muted-foreground">
            Accent{" "}
            <span className="ml-1 font-medium text-foreground">
              {current.name}
            </span>
          </legend>
          <div className="grid grid-cols-5 gap-1">
            {calliAccents.map(({ id, name, swatch }) => (
              <label
                key={id}
                className="relative flex h-11 cursor-pointer items-center justify-center"
              >
                <input
                  type="radio"
                  name={accentGroup}
                  checked={accent === id}
                  onChange={() => setCalliAccent(id)}
                  className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0"
                  aria-label={name}
                  title={name}
                />
                <span
                  title={name}
                  aria-hidden
                  className="flex size-10 items-center justify-center rounded-full border-2 border-transparent peer-checked:border-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring"
                >
                  <span
                    className="size-6 rounded-full border border-foreground/15"
                    style={{ backgroundColor: swatch }}
                  />
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-sm text-muted-foreground">
            Color mode
          </legend>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-muted p-1">
            {schemes.map(({ value, label, icon: Icon }) => (
              <label key={value} className="relative cursor-pointer">
                <input
                  type="radio"
                  name={schemeGroup}
                  checked={(mounted ? theme : "system") === value}
                  onChange={() => setTheme(value)}
                  className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0"
                />
                <span className="flex min-h-10 items-center justify-center gap-1.5 rounded-[0.625rem] px-1 font-medium peer-checked:bg-card peer-checked:text-foreground peer-checked:shadow-sm peer-focus-visible:outline-2 peer-focus-visible:outline-ring">
                  <Icon className="size-3.5" aria-hidden />
                  {label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </PopoverContent>
    </Popover>
  )
}
