# Calli design previews

The app gallery captures the complete Notes, Mail and Editor windows from the
React Storybook in `calli-ui/design-reference`. The windows use fictional content.

The captures use the Iris palette and Facets wallpaper. The selected stories
use Calli’s wallpaper and Lucide glyphs. App icons and album covers from
Storybook’s third-party fixtures are excluded. `source.json` records the source
revision, stories, theme settings and exported dimensions.

To refresh, install the website dependencies and start the design reference
from a sibling `calli-ui` checkout:

```sh
cd ../calli-ui/design-reference
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm storybook
```

From the website checkout, run:

```sh
node scripts/capture-calli-previews.mjs
```

The script accepts the path to the design-reference directory and the local
Storybook URL as optional arguments, in that order. Use the same checkout for
the path and the running Storybook. Inspect each image after recapturing. If
the story geometry changes, update the intrinsic dimensions in the website
components.

## Device previews

The desktop preview composes Calli’s reference window, wallpaper and dock with
sample content and Lucide glyphs. The tablet workspace pairs Calli Notes
patterns with the reference touch dock. Desktop, Tablet and Phone use light Iris. Watch uses the reference watch face with Iris light tokens applied for
the capture. Hub shows its day look and the status colors from the reference.

With the same design-reference Storybook running in development mode, run
`node scripts/capture-calli-devices.mjs` from the website checkout. It accepts
the same optional path and URL as the app capture script. It registers the
temporary Desktop and Tablet stories just for capture and records the source in
`devices/source.json`.

## Responsive sizes

After refreshing either set of captures, run `node scripts/resize-calli-previews.mjs`
to regenerate the smaller WebP variants. The static site lets the browser
choose a variant using the rendered width and pixel density. The app preview
dialogs link to the original files for a full-size view.
