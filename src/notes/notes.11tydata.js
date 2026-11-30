export default {
  layout: "note.liquid",
  tags: ["writing"],
  eleventyComputed: {
    markdownUrl: ({ page }) => `${page.url.replace(/\/$/, "")}.md`,
  },
}
