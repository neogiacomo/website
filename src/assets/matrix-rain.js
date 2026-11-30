const cellSize = 16
const alphabet = "01234567890123456789:=+*<>ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜ"
const onDark = ["#e4ffeb", "#4bff72", "#14c845", "#09802b", "#054419"]
const onLight = ["#073c1c", "#127439", "#3a9357", "#73ae85", "#a6c9ac"]

function randomInt(limit) {
  return Math.floor(Math.random() * limit)
}

function glyph() {
  return alphabet[randomInt(alphabet.length)]
}

function streamAt(row) {
  const length = 7 + randomInt(22)
  return {
    row,
    pace: 1 + randomInt(4),
    font: randomInt(4) === 0 ? "bold 14px monospace" : "14px monospace",
    glyphs: Array.from({ length }, glyph),
    stops: [
      0,
      1,
      Math.ceil(length * 0.28),
      Math.ceil(length * 0.55),
      Math.ceil(length * 0.8),
      length,
    ],
  }
}

export function startMatrixRain(context, initiallyDark) {
  const canvas = context.canvas
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
  let palette = initiallyDark ? onDark : onLight
  let columns = []
  let rows = 0
  let tick = 0
  let timer

  function paint(stream, index, fullTrail = false) {
    const x = index * cellSize
    context.font = stream.font
    // A glyph stays in its terminal cell. Repaint it only as the passing head changes its shade.
    for (let shade = 0; shade < palette.length; shade++) {
      context.fillStyle = palette[shade]
      const start = stream.stops[shade]
      const end = fullTrail ? stream.stops[shade + 1] : start + 1
      for (let age = start; age < end; age++) {
        const row = stream.row - age
        if (row < 0 || row >= rows) continue
        const y = row * cellSize
        context.clearRect(x, y, cellSize, cellSize)
        context.fillText(
          stream.glyphs[row % stream.glyphs.length],
          x + cellSize / 2,
          y + cellSize / 2,
          cellSize
        )
      }
    }
    context.clearRect(x, (stream.row - stream.glyphs.length) * cellSize, cellSize, cellSize)
  }

  function repaint() {
    columns.forEach((stream, index) => paint(stream, index, true))
  }

  function resize() {
    const scale = Math.min(window.devicePixelRatio || 1, 2)
    const width = Math.round(canvas.clientWidth * scale)
    const height = Math.round(canvas.clientHeight * scale)
    if (width === canvas.width && height === canvas.height) return
    canvas.width = width
    canvas.height = height
    context.setTransform(scale, 0, 0, scale, 0, 0)
    context.textBaseline = "middle"
    context.textAlign = "center"
    rows = Math.ceil(canvas.clientHeight / cellSize)
    columns = Array.from({ length: Math.ceil(canvas.clientWidth / cellSize) }, () =>
      streamAt(randomInt(rows + 12) - 6)
    )
    repaint()
  }

  function advance() {
    tick++
    columns.forEach((stream, index) => {
      if ((tick + index) % stream.pace !== 0) return
      stream.row++
      if (stream.row >= rows + stream.glyphs.length) {
        columns[index] = streamAt(-1 - randomInt(14))
        return
      }
      if (stream.row >= 0) stream.glyphs[stream.row % stream.glyphs.length] = glyph()
      paint(stream, index)
    })
  }

  function syncPlayback() {
    window.clearInterval(timer)
    if (!reducedMotion.matches && !document.hidden) timer = window.setInterval(advance, 60)
  }

  resize()
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  reducedMotion.addEventListener("change", syncPlayback)
  document.addEventListener("visibilitychange", syncPlayback)
  syncPlayback()

  return {
    setDark(dark) {
      const next = dark ? onDark : onLight
      if (next === palette) return
      palette = next
      repaint()
    },
    stop() {
      window.clearInterval(timer)
      observer.disconnect()
      reducedMotion.removeEventListener("change", syncPlayback)
      document.removeEventListener("visibilitychange", syncPlayback)
      canvas.width = 0
      canvas.height = 0
    },
  }
}
