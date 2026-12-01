import { execFileSync } from "node:child_process"
import { mkdir, unlink, writeFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

import { desktopStory } from "./calli-desktop-story.mjs"
import { tabletStory } from "./calli-tablet-story.mjs"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const reference = resolve(
  process.argv[2] ?? resolve(root, "../calli-ui/design-reference")
)
const base = process.argv[3] ?? "http://localhost:6006"
const output = resolve(root, "public/previews/devices")
const websiteStories = [
  ["WebsiteDesktop.stories.tsx", desktopStory],
  ["WebsiteTablet.stories.tsx", tabletStory],
]

const require = createRequire(import.meta.url)
const sharp = createRequire(require.resolve("next/package.json"))("sharp")
const { chromium } = createRequire(resolve(reference, "package.json"))(
  "playwright"
)

const captures = [
  {
    name: "desktop-iris-light",
    story: "calli-devices-desktop-website--workspace",
    selector: ".s-frame",
  },
  {
    name: "tablet-iris-light",
    story: "calli-devices-tablet-website--workspace",
    selector: ".s-frame",
  },
  {
    name: "phone",
    story: "calli-devices-phone--lock-screen",
    selector: ".s-frame",
  },
  {
    name: "watch-iris-light",
    story: "calli-devices-watch--face",
    selector: ".s-frame",
    frameTheme: "CalliTonalTheme",
  },
  {
    name: "hub",
    story: "calli-devices-hub-built-home-and-rooms--home-light",
    selector: ".h-screen",
  },
]

const revision = execFileSync("git", ["rev-parse", "HEAD"], {
  cwd: reference,
  encoding: "utf8",
}).trim()
const settings = {
  seed: "iris",
  scheme: "light",
  wallpaper: "facets",
  chrome: "tonal",
  acrylic: "on",
  input: "pointer",
}

const temporaryStories = []
try {
  for (const [filename, content] of websiteStories) {
    const path = resolve(reference, "src/calli/stories", filename)
    await writeFile(path, content, { flag: "wx" })
    temporaryStories.push(path)
  }
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1100 },
      deviceScaleFactor: 2,
      reducedMotion: "reduce",
    })
    await mkdir(output, { recursive: true })
    const source = []
    for (const { name, story, selector, frameTheme } of captures) {
      const url = new URL("/iframe.html", base)
      url.searchParams.set("id", story)
      url.searchParams.set("viewMode", "story")
      url.searchParams.set(
        "globals",
        Object.entries(settings)
          .map(([key, value]) => `${key}:${value}`)
          .join(";")
      )
      const response = await page.goto(url.href, {
        waitUntil: "domcontentloaded",
      })
      if (!response?.ok()) throw new Error(`Could not load ${story}`)
      const target = page.locator(selector).first()
      await target.waitFor({ state: "visible", timeout: 20000 })
      // The reference Watch story defaults to dark. Capture its same face in Iris light.
      if (frameTheme) {
        await target.evaluate((frame, theme) => {
          frame.setAttribute("data-calli-theme", theme)
        }, frameTheme)
      }
      await page.evaluate(() => document.fonts.ready.then(() => {}))
      const png = await target.screenshot({
        animations: "disabled",
        omitBackground: true,
      })
      const info = await sharp(png)
        .webp({ quality: 91 })
        .toFile(resolve(output, `${name}.webp`))
      source.push({
        name,
        story,
        selector,
        globals: settings,
        frameTheme,
        width: info.width,
        height: info.height,
      })
      console.log(`Captured ${name} (${info.width}×${info.height})`)
    }
    await writeFile(
      resolve(output, "source.json"),
      JSON.stringify(
        {
          repository: "calli-ui/design-reference",
          revision,
          backingScale: 2,
          captures: source,
        },
        null,
        2
      ) + "\n"
    )
  } finally {
    await browser.close()
  }
} finally {
  await Promise.all(temporaryStories.map((path) => unlink(path)))
}
