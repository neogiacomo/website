import { startMatrixRain } from "./matrix-rain.js"

const root = document.documentElement
const themeButton = document.getElementById("theme-toggle")
const systemDark = window.matchMedia("(prefers-color-scheme: dark)")
const matrixButton = document.getElementById("matrix-toggle")
const rain = document.getElementById("matrix-rain")
const context = rain.getContext("2d")
let renderer

function darkTheme() {
  const theme = root.style.colorScheme || root.dataset.theme
  return theme ? theme === "dark" : systemDark.matches
}

function syncThemeButton() {
  const dark = darkTheme()
  themeButton.setAttribute("aria-pressed", String(dark))
  themeButton.title = dark ? "Switch to light theme" : "Switch to dark theme"
  renderer?.setDark(dark)
}

themeButton.addEventListener("click", () => {
  const theme = darkTheme() ? "light" : "dark"
  root.style.removeProperty("color-scheme")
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

function setRain(active) {
  const action = active ? "leave the matrix" : "enter the matrix"
  matrixButton.setAttribute("aria-label", action)
  matrixButton.title = active ? `${action} (Esc)` : action
  rain.hidden = !active
  // Enter on a black screen without replacing the reader's saved preference.
  root.style.colorScheme = active ? "dark" : ""
  if (active) {
    renderer = startMatrixRain(context)
  } else {
    renderer.stop()
    renderer = undefined
  }
  syncThemeButton()
}

matrixButton.addEventListener("click", () => setRain(rain.hidden))
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !rain.hidden) setRain(false)
})
matrixButton.hidden = !context
