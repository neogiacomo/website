export default {
  layout: "note.liquid",
  tags: ["notes"],
  eleventyComputed: {
    markdownUrl: ({ page }) => `${page.url.replace(/\/$/, "")}.md`,
    shareImage: ({ page }) => `${page.url.replace(/\/$/, "")}.png`,
  },
}
