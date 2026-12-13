import { HtmlBasePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

// When the site is served from a sub-folder (GitHub Pages project sites are),
// set PATH_PREFIX, e.g. PATH_PREFIX=/Brad-Portfolio/. Every internal link and
// asset URL in the built HTML is rewritten to match.
const pathPrefix = process.env.PATH_PREFIX || "/";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Every <img> in a template is turned into AVIF + WebP at several widths,
  // with width/height filled in. Source images live in src/assets/img.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["avif", "webp"],
    widths: [480, 960, 1600],
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async" },
    },
  });

  eleventyConfig.addPassthroughCopy({ "src/assets/css": "assets/css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/fonts": "assets/fonts" });
  eleventyConfig.addPassthroughCopy({ "src/assets/social": "assets/social" });
  eleventyConfig.addPassthroughCopy({ "src/assets/favicon": "/" });
  eleventyConfig.addWatchTarget("src/assets/css/");

  const longDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
  eleventyConfig.addFilter("readableDate", (iso) => longDate.format(new Date(iso)));
  eleventyConfig.addFilter("absoluteUrl", (path, base) =>
    base.replace(/\/$/, "") + "/" + String(path).replace(/^\//, ""));
  eleventyConfig.addFilter("published", (games) => games.filter((g) => g.published));

  return {
    pathPrefix,
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
