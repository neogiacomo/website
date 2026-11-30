export default {
  layout: "note.liquid",
  eleventyComputed: {
    markdownUrl: ({ page }) => `${page.url.replace(/\/$/, "")}.md`,
  },
}
