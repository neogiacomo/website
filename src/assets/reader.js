const root = document.documentElement
const themeButton = document.getElementById("theme-toggle")
const systemDark = window.matchMedia("(prefers-color-scheme: dark)")

function darkTheme() {
  return root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches
}

function syncThemeButton() {
  themeButton.setAttribute("aria-pressed", String(darkTheme()))
}

themeButton.addEventListener("click", () => {
  const theme = darkTheme() ? "light" : "dark"
  root.dataset.theme = theme
  syncThemeButton()
  try {
    localStorage.setItem("reader-theme", theme)
  } catch {
    // The choice still works for this page if storage is unavailable.
  }
})
systemDark.addEventListener("change", syncThemeButton)
window.addEventListener("storage", event => {
  if (event.key !== "reader-theme" && event.key !== null) return
  if (event.newValue === "dark" || event.newValue === "light") root.dataset.theme = event.newValue
  else delete root.dataset.theme
  syncThemeButton()
})
syncThemeButton()
themeButton.hidden = false

const matrixButton = document.getElementById("matrix-toggle")
const rain = document.getElementById("matrix-rain")

function makeStream() {
  const stream = document.createElement("span")
  const length = 7 + Math.floor(Math.random() * 12)
  const seconds = 3 + Math.random() * 4
  stream.textContent = Array.from({ length }, () => Math.floor(Math.random() * 10)).join("\n")
  stream.style.animationDuration = `${seconds}s`
  stream.style.animationDelay = `${-Math.random() * seconds}s`
  return stream
}

const resizeRain = new ResizeObserver(() => {
  const columns = Math.ceil(rain.clientWidth / 32)
  while (rain.childElementCount < columns) rain.append(makeStream())
  while (rain.childElementCount > columns) rain.lastElementChild.remove()
})

function setRain(active) {
  matrixButton.textContent = active ? "leave the matrix" : "enter the matrix"
  rain.hidden = !active
  if (active) {
    resizeRain.observe(rain)
  } else {
    resizeRain.disconnect()
    rain.replaceChildren()
  }
}

matrixButton.addEventListener("click", () => setRain(rain.hidden))
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !rain.hidden) setRain(false)
})
matrixButton.hidden = false
