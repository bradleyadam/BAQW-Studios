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
//                    poster: "/assets/img/in-development/poster.png", label: "..." }
//                Put image files in src/assets/img/in-development/.
//   latestUpdate Optional: { date: "2026-12-01", text: "What changed." }
//
// Do not add release dates or features that are not confirmed.

export default {
  visible: false,
  project: null,
};
