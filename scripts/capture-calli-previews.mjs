import { execFileSync } from "node:child_process"
import { mkdir, writeFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const reference = resolve(
  process.argv[2] ?? resolve(root, "../calli-ui/design-reference")
)
const storybook = process.argv[3] ?? "http://localhost:6006"
const output = resolve(root, "public/previews")

const require = createRequire(import.meta.url)
const nextRequire = createRequire(require.resolve("next/package.json"))
const sharp = nextRequire("sharp")
const { chromium } = createRequire(resolve(reference, "package.json"))(
  "playwright"
)

const globals = {
  seed: "iris",
  wallpaper: "facets",
  chrome: "tonal",
  scheme: "light",
  acrylic: "on",
  input: "pointer",
}
const captures = [
  {
    name: "dash",
    story: "calli-devices-desktop-launcher-and-overview--dash",
    selector: ".s-frame",
  },
  { name: "notes", story: "calli-apps-notes--notes", selector: ".c-window" },
  { name: "mail", story: "calli-apps-email--inbox", selector: ".c-window" },
  {
    name: "editor",
    story: "calli-apps-editor--code-file",
    selector: ".c-window",
  },
]
const compact = {
  name: "dash-compact",
  source: "dash",
  crop: { left: 0, top: 0, width: 960, height: 990 },
}
const backingScale = 2
const revision = execFileSync("git", ["rev-parse", "HEAD"], {
  cwd: reference,
  encoding: "utf8",
}).trim()

const browser = await chromium.launch()
try {
  const page = await browser.newPage({
    viewport: { width: 1400, height: 900 },
    deviceScaleFactor: backingScale,
    reducedMotion: "reduce",
  })
  const previews = []
  for (const capture of captures) {
    const url = new URL("/iframe.html", storybook)
    url.searchParams.set("id", capture.story)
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
    if (!response?.ok()) throw new Error(`Could not load ${capture.story}`)
    const subject = page.locator(capture.selector)
    await subject.waitFor({ state: "visible" })
    await page.evaluate(() => document.fonts.ready)
    const png = await subject.screenshot({ animations: "disabled" })
    previews.push({
      ...capture,
      data: await sharp(png)
        .webp(capture.name === "dash" ? { quality: 90 } : { lossless: true })
        .toBuffer(),
    })
    if (capture.name === compact.source) {
      previews.push({
        ...compact,
        data: await sharp(png)
          .extract(compact.crop)
          .webp({ quality: 90 })
          .toBuffer(),
      })
    }
  }

  await mkdir(output, { recursive: true })
  const records = []
  for (const { data, ...capture } of previews) {
    const { width, height } = await sharp(data).metadata()
    await writeFile(resolve(output, `calli-${capture.name}.webp`), data)
    records.push({ ...capture, width, height })
    console.log(`Captured ${capture.name} (${width}×${height})`)
  }
  await writeFile(
    resolve(output, "source.json"),
    JSON.stringify(
      {
        repository: "calli-ui/design-reference",
        revision,
        globals,
        backingScale,
        captures: records,
      },
      null,
      2
    ) + "\n"
  )
} finally {
  await browser.close()
}
