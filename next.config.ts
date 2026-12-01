import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Static HTML export so the site can be served by GitHub Pages.
  output: "export",
  // GitHub Pages serves the prebuilt preview variants as static files.
  images: { unoptimized: true },
  // Emit directory-style routes (e.g. /foo/index.html) for clean static serving.
  trailingSlash: true,
}

export default nextConfig
