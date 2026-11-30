export default function (eleventy) {
  eleventy.addPassthroughCopy("src/assets")
  eleventy.addCollection("notes", collection => collection.getFilteredByGlob("src/notes/**/*.md"))
  eleventy.setLiquidOptions({ timezoneOffset: 0 })
  // Eleventy disables indented code blocks; keep both standard Markdown code syntaxes for notes.
  eleventy.amendLibrary("md", markdown => markdown.enable("code"))
}

export const config = {
  dir: { input: "src" },
  markdownTemplateEngine: false,
}
