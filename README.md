# BAQW Studios website

The BAQW Studios website. A static site built with [Eleventy](https://www.11ty.dev/):
plain HTML and CSS, no client-side JavaScript, no backend.

## Run it

```
npm install
npm run dev      # local preview at http://localhost:8080
npm run build    # writes the finished site to _site/
```

## Where things are

| What | Where |
|---|---|
| All game entries | `src/_data/games.json` |
| The public catalogue (published entries only) | `src/_data/publishedGames.js` |
| "Currently in Development" showcase | `src/_data/inDevelopment.js` |
| Studio name, navigation, contact details | `src/_data/site.json` |
| Development principles | `src/_data/principles.json` |
| Page templates | `src/*.njk`, `src/games/` |
| Layout, header, footer, reusable pieces | `src/_includes/` |
| Styles (one file, design tokens at the top) | `src/assets/css/main.css` |
| Source images | `src/assets/img/` |
| Social sharing images (1200 x 630) | `src/assets/social/` |
| Fonts (self-hosted, Open Font License) | `src/assets/fonts/` |

## Common changes

**Add a published game.** Add an entry to `src/_data/games.json`, copying the
shape of an existing one, and put its images in `src/assets/img/games/<slug>/`.
The catalogue, the game's own page and the sitemap are generated from that
entry. Set `"featured": true` on exactly one game to feature it on the homepage.
Set `"published": false` to keep an entry private: it gets no page, no
catalogue entry and no sitemap entry until it is set to `true`.

Each game has `art` (title or cover art, shown whole on its card and page),
`screenshots` (gameplay; the one marked `"showcase": true`, or else the first, is
the featured game's showcase image on the homepage), optional `portraitScreenshots` (phone-layout shots, shown in their
own narrow row) and, for the featured game, `highlights` (the short list beside
the showcase).

**Show or change the project in development.** Edit
`src/_data/inDevelopment.js`. The file explains its fields. It holds one
project at a time, and `visible: false` removes the section from the site.
Nothing appears there unless it is written into that file. Videos and their
poster images go in `src/assets/video/` and are copied to the site unchanged.

**Change contact details.** Edit `contact` in `src/_data/site.json`. Each
entry in `links` adds a row on the Contact page and the homepage.

**Images.** Use an ordinary `<img src="/assets/img/...">` in a template. The
build converts it to AVIF and WebP at several sizes and fills in the width and
height. Keep source images as PNG or JPEG.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages
on every push to `main`. For this to work, the repository's Pages setting
(Settings > Pages > Build and deployment > Source) must be set to
**GitHub Actions**.

The site is served from `/BAQW-Studios/`. The workflow takes that path from the
repository's name (`PATH_PREFIX`), so renaming the repository does not break
links. After a rename, update `url` in `src/_data/site.json` to match. If the
site moves to its own domain, remove the `PATH_PREFIX` line and update `url`.

## Asset sources

- Reclamation IDLE logo: the game's cover image on itch.io. Title screen and
  gameplay screenshots: captured from the public version 1.0 web build.
- Alien Defence title screen and gameplay screenshots: captured from the
  original 2018 build.
