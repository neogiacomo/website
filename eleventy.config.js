import katex from "@traptitech/markdown-it-katex"

export default function (eleventy) {
  eleventy.addPassthroughCopy("src/assets")
  eleventy.addFilter("readingMinutes", text => {
    const words = text.match(/\S+/gu) ?? []
    return Math.max(1, Math.ceil(words.length / 200))
  })
  eleventy.setLiquidOptions({ timezoneOffset: 0 })
  eleventy.amendLibrary("md", markdown => {
    markdown.enable("code")
    markdown.use(katex, { output: "mathml" })
    for (const rule of ["math_inline", "math_block"]) {
      const renderMath = markdown.renderer.rules[rule]
      markdown.renderer.rules[rule] = (...args) =>
        renderMath(...args).replace('<span class="katex">', '<span class="katex" tabindex="0">')
    }
  })
}

export const config = {
  dir: { input: "src" },
  markdownTemplateEngine: false,
}
