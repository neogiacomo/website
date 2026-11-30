import katex from "katex"

function inlineMath(state, silent) {
  const { src, pos, posMax } = state
  if (src[pos] !== "$") return false

  const start = pos + 1
  if (start >= posMax || /[ \t]/u.test(src[start])) return false
  if (src[start] === "$") {
    if (!silent) state.pending += "$$"
    state.pos = start + 1
    return true
  }

  let end = start
  while (end < posMax && src[end] !== "$") {
    end += src[end] === "\\" ? 2 : 1
  }
  if (end >= posMax || /[ \t]/u.test(src[end - 1]) || /\d/u.test(src.charAt(end + 1))) {
    return false
  }

  if (!silent) state.push("math", "math", 0).content = src.slice(start, end)
  state.pos = end + 1
  return true
}

function blockMath(state, startLine, endLine, silent) {
  const start = state.bMarks[startLine] + state.tShift[startLine]
  if (!state.src.startsWith("$$", start) || state.sCount[startLine] - state.blkIndent >= 4) {
    return false
  }
  if (silent) return true

  let content = ""
  let nextLine = startLine
  while (nextLine < endLine) {
    if (!state.isEmpty(nextLine) && state.sCount[nextLine] < state.blkIndent) break
    const first = nextLine === startLine
    const line = first
      ? state.src.slice(start + 2, state.eMarks[startLine])
      : state.getLines(nextLine, nextLine + 1, state.sCount[startLine], false)
    nextLine++

    const trimmed = line.trimEnd()
    if (trimmed.endsWith("$$")) {
      content += trimmed.slice(0, -2)
      break
    }
    if (!first || trimmed) content += `${line}\n`
  }

  const token = state.push("math", "math", 0)
  token.content = content
  token.map = [startLine, nextLine]
  state.line = nextLine
  return true
}

export default function markdownMath(markdown) {
  markdown.inline.ruler.after("escape", "math", inlineMath)
  markdown.block.ruler.after("blockquote", "math", blockMath, {
    alt: ["paragraph", "reference", "blockquote", "list"],
  })

  markdown.renderer.rules.math = (tokens, index) => {
    const { content, block } = tokens[index]
    let html
    try {
      html = katex
        .renderToString(content, { displayMode: block, output: "mathml", trust: false })
        .replace('<span class="katex">', '<span class="katex" tabindex="0">')
    } catch (error) {
      if (!(error instanceof katex.ParseError)) throw error
      const { escapeHtml } = markdown.utils
      html = `<span class="katex-error" title="${escapeHtml(error.message)}">${escapeHtml(content)}</span>`
    }
    return block ? `<p class="katex-block">${html}</p>\n` : html
  }
}
