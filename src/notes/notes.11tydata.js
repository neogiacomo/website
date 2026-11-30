export default {
  layout: "note.liquid",
  eleventyComputed: {
    markdownUrl: ({ page }) => `${page.url}index.md`,
  },
}
