import { readFileSync } from "node:fs";

// "Currently in Development" showcase on the homepage.
//
// This file is the only thing that controls the section. Nothing is read from
// project folders or repositories, so a project appears only when it is
// written here by hand.
//
//   visible: false  -> the whole section is left out of the site.
//   visible: true   -> the one project below is shown.
//
// There is room for one project only. To feature a different project, replace
// the contents of `project`; the previous one disappears.
//
// Project fields:
//   title        Project name (or working title).
//   description  One short paragraph. Describe only what is confirmed.
//   stage        Current development stage, e.g. "Prototype", "Alpha".
//   media        Optional list of screenshots or one video:
//                  { type: "image", src: "/assets/img/in-development/shot.png", alt: "..." }
//                  { type: "video", src: "/assets/video/clip.mp4",
//                    poster: "/assets/video/clip-poster.jpg", label: "...",
//                    width: 1280, height: 720 }
//                Put image files in src/assets/img/in-development/.
//                Put video files and their poster image in src/assets/video/
//                (create the folder). They are copied to the site unchanged,
//                so export them at the size and quality you want served:
//                MP4 (H.264) or WebM, ideally under a few megabytes. `src`
//                can be a list, e.g. ["/assets/video/clip.webm",
//                "/assets/video/clip.mp4"], and the browser picks the first
//                it can play. `label` describes the video for screen readers.
//                `width` and `height` are the video's pixel size; they stop
//                the page jumping while it loads.
//   progress     Optional: { complete: ["..."], inProgress: ["..."], queued: ["..."] }
//                Three short lists of what is finished, being worked on and
//                still to come. Leave a list out, or empty, to hide it.
//   latestUpdate Optional: { date: "2026-12-01", text: "What changed." }
//
// Do not add release dates or features that are not confirmed.

// The progress lists and the latest update come from remakeStatus.json, next
// to this file. That file is written by an automation in the remake's own
// repository whenever its docs/site-status.json changes, so do not edit it
// here: the next update would overwrite the change.
const status = JSON.parse(readFileSync(new URL("./remakeStatus.json", import.meta.url), "utf8"));

export default {
  visible: true,
  project: {
    title: "Alien Defence Remake",
    stage: "Rebuilding the original",
    description:
      "A rebuild of the 2018 original from the ground up for modern browsers. The first goal is to recreate the game as it was: a ship you rotate and thrust, UFOs that split when shot, and a boss every five waves.",
    progress: {
      complete: status.complete,
      inProgress: status.inProgress,
      queued: status.queued,
    },
    latestUpdate: { date: status.updated, text: status.latestUpdate },
  },
};
