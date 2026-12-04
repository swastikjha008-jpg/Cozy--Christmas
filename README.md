# Silent Eve · Santa Flight Edition

A snowy village on Christmas Eve, animated with winter flurries, warm lamplight, and a pixel-art flyby.

![Santa and his reindeer crossing the snowy village](docs/preview.gif)

The supplied village artwork is preserved in a lossless WebP and sharpened on a 1920 × 1080 canvas when the wallpaper opens. Santa and his two reindeer enter from the right on load, cross the sky in six seconds, and return 15 seconds after leaving. Gold sparkles fade behind the sleigh. The wallpaper uses a fixed camera, fills the viewport, and respects reduced-motion settings.

## Run with pnpm

Use Node.js 24 and pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

```sh
pnpm build
pnpm preview
```

## Deploy

Push the source folder to the `main` branch of your GitHub repository, select **GitHub Actions** under **Settings → Pages**, then run **Deploy Silent Eve** from the Actions tab. The included Pages workflow builds the site with pnpm and publishes `dist`.

For a static hosting service that accepts folder uploads, upload the included `dist` folder. It contains the built wallpaper and all required artwork.

## Offline wallpaper

Run `pnpm build:wallpaper` to create `wallpaper/index.html`, a self-contained browser preview. Wallpaper Engine can import the HTML file through **Create Wallpaper**. The village artwork comes from the supplied image, with custom sleigh, reindeer, and sparkle pixel art layered on top.
