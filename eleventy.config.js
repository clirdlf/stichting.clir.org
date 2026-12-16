export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2":
      "assets/figtree-latin-wght-normal.woff2",
    "node_modules/@fontsource-variable/figtree/LICENSE": "assets/figtree-license.txt",
  });

  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.ELEVENTY_PATH_PREFIX || "/",
  };
}
