import markdownMath from "./lib/markdown-math.js"

export default function (eleventy) {
  eleventy.addPassthroughCopy("src/assets")
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    eleventy.addGlobalData("shareImageOrigin", `https://${process.env.VERCEL_URL}`)
  }
  // The RSS feed passes each note's permalink as the base for its links and images.
  eleventy.htmlTransformer.addUrlTransform(
    "html",
    function (url) {
      return new URL(url, this.baseHref).href
    },
    { enabled: ({ baseHref }) => Boolean(baseHref) }
  )
  eleventy.addFilter("readingMinutes", text => {
    const words = text.match(/\S+/gu) ?? []
    return Math.max(1, Math.ceil(words.length / 200))
  })
  eleventy.setLiquidOptions({ timezoneOffset: 0 })
  eleventy.amendLibrary("md", markdown => {
    markdown.enable("code")
    markdown.use(markdownMath)
  })
}

export const config = {
  dir: { input: "src" },
  markdownTemplateEngine: false,
}
