import { fileURLToPath } from "node:url"
import sharp from "sharp"

export const data = {
  pagination: {
    data: "collections.notes",
    size: 1,
    alias: "card",
    before: (notes, { site }) => [
      { url: site.shareImage },
      ...notes.map(({ data }) => ({ url: data.shareImage, title: data.title })),
    ],
  },
  permalink: ({ card }) => card.url,
  eleventyExcludeFromCollections: true,
}

const width = 1200
const height = 630
const margin = 96
const portrait = fileURLToPath(new URL("./assets/icon.png", import.meta.url))
const fontfile = fileURLToPath(
  import.meta.resolve("@expo-google-fonts/tinos/400Regular/Tinos_400Regular.ttf")
)

function renderText(value, size, maxWidth, maxHeight) {
  const escaped = value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  return sharp({
    text: {
      text: `<span foreground="#20211f">${escaped}</span>`,
      font: `Tinos, Times New Roman, serif ${size}`,
      fontfile,
      width: maxWidth,
      wrap: "word-char",
      rgba: true,
    },
  })
    .resize({ width: maxWidth, height: maxHeight, fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer({ resolveWithObject: true })
}

export default async function ({ card, site }) {
  const iconSize = card.title ? 64 : 160
  const gap = card.title ? 24 : 48
  const icon = await sharp(portrait)
    .resize(iconSize, iconSize, { kernel: "nearest" })
    .png()
    .toBuffer()
  const name = await renderText(
    site.name,
    card.title ? 44 : 96,
    width - 2 * margin - iconSize - gap,
    iconSize
  )
  const left = card.title ? margin : Math.round((width - iconSize - gap - name.info.width) / 2)
  const top = card.title ? height - margin - iconSize : Math.round((height - iconSize) / 2)
  const layers = [
    { input: icon, left, top },
    {
      input: name.data,
      left: left + iconSize + gap,
      top: top + Math.round((iconSize - name.info.height) / 2),
    },
  ]

  if (card.title) {
    const availableHeight = top - margin - 48
    const title = await renderText(card.title, 90, width - 2 * margin, availableHeight)
    layers.push({
      input: title.data,
      left: margin,
      top: margin + Math.round((availableHeight - title.info.height) / 2),
    })
  }

  return sharp({ create: { width, height, channels: 3, background: "#fdfdfa" } })
    .composite(layers)
    .png()
    .toBuffer()
}
