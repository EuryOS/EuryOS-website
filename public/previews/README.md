# Calli design previews

The homepage images come from the React Storybook in `calli-ui/design-reference`.
The hero shows Dash with Quick settings and Notifications. On small screens the
image focuses on Quick settings. The gallery shows the complete Notes, Mail and
Editor windows with fictional content.

The captures use the Iris palette and Facets wallpaper. The selected stories
use Calli’s wallpaper and Lucide glyphs. App icons and album covers from
Storybook’s third-party fixtures are excluded. `source.json` records the source
revision, stories, theme settings, crop and exported dimensions.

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
the story geometry changes, check the compact crop and update the intrinsic
dimensions in the website components.
