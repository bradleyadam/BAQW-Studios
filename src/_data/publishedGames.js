// The public catalogue: every game in games.json with "published": true.
//
// All pages are built from this list, never from games.json directly. A game
// with "published": false gets no page, no catalogue entry and no sitemap
// entry, so it can sit in games.json while it is being prepared.

import { readFileSync } from "node:fs";

const games = JSON.parse(readFileSync(new URL("./games.json", import.meta.url), "utf8"));

export default games.filter((game) => game.published === true);
