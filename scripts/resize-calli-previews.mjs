import { mkdir } from "node:fs/promises"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

import widths from "../lib/calli-preview-widths.json" with { type: "json" }

const root = fileURLToPath(new URL("../public", import.meta.url))
const require = createRequire(import.meta.url)
const sharp = createRequire(require.resolve("next/package.json"))("sharp")

for (const [src, sizes] of Object.entries(widths)) {
  const original = sharp(join(root, src))
  const { width } = await original.metadata()

  for (const size of sizes) {
    if (size >= width) {
      throw new Error(`${src} is too small for a ${size}px variant`)
    }
    const target = join(root, src.replace(/\.webp$/, `-${size}w.webp`))
    await mkdir(dirname(target), { recursive: true })
    const { size: bytes } = await original
      .clone()
      .resize({ width: size, withoutEnlargement: true })
      .webp({ quality: 84, effort: 6, smartSubsample: true })
      .toFile(target)
    console.log(`${src} → ${size}px, ${(bytes / 1024).toFixed(1)} KiB`)
  }
}
