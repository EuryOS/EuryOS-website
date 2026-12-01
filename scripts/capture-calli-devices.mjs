import { execFileSync } from "node:child_process"
import { mkdir, unlink, writeFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

import { desktopStory } from "./calli-desktop-story.mjs"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const reference = resolve(
  process.argv[2] ?? resolve(root, "../calli-ui/design-reference")
)
const base = process.argv[3] ?? "http://localhost:6006"
const output = resolve(root, "public/previews/devices")
const storyPath = resolve(
  reference,
  "src/calli/stories/WebsiteDesktop.stories.tsx"
)

const require = createRequire(import.meta.url)
const sharp = createRequire(require.resolve("next/package.json"))("sharp")
const { chromium } = createRequire(resolve(reference, "package.json"))(
  "playwright"
)

const desktop = "calli-devices-desktop-website--workspace"
const seeds = ["iris", "persimmon", "lagoon", "moss", "rose"]
const captures = seeds.flatMap((seed) =>
  ["light", "dark"].map((scheme) => ({
    name: `desktop-${seed}-${scheme}`,
    story: desktop,
    selector: ".s-frame",
    seed,
    scheme,
  }))
)
captures.push(
  {
    name: "tablet",
    story: "calli-devices-tablet--app-switcher",
    selector: ".s-frame",
  },
  {
    name: "phone",
    story: "calli-devices-phone--lock-screen",
    selector: ".s-frame",
  },
  { name: "watch", story: "calli-devices-watch--face", selector: ".s-frame" },
  {
    name: "hub",
    story: "calli-devices-hub-built-home-and-rooms--home-light",
    selector: ".h-screen",
  }
)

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

await writeFile(storyPath, desktopStory, { flag: "wx" })
try {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1100 },
      deviceScaleFactor: 2,
      reducedMotion: "reduce",
    })
    await mkdir(output, { recursive: true })
    const source = []
    for (const {
      name,
      story,
      selector,
      seed = settings.seed,
      scheme = settings.scheme,
    } of captures) {
      const globals = { ...settings, seed, scheme }
      const url = new URL("/iframe.html", base)
      url.searchParams.set("id", story)
      url.searchParams.set("viewMode", "story")
      url.searchParams.set(
        "globals",
        Object.entries(globals)
          .map(([key, value]) => `${key}:${value}`)
          .join(";")
      )
      const response = await page.goto(url.href, {
        waitUntil: "domcontentloaded",
      })
      if (!response?.ok()) throw new Error(`Could not load ${story}`)
      const target = page.locator(selector).first()
      await target.waitFor({ state: "visible", timeout: 12000 })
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
        globals,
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
  await unlink(storyPath)
}
