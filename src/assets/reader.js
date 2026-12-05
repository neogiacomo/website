import { startMatrixRain } from "./matrix-rain.js"

const root = document.documentElement
const themeButton = document.getElementById("theme-toggle")
const systemDark = window.matchMedia("(prefers-color-scheme: dark)")
const matrixButton = document.getElementById("matrix-toggle")
const rain = document.getElementById("matrix-rain")
const context = rain.getContext("2d")
let renderer

function darkTheme() {
  const theme = root.dataset.theme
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
  root.dataset.theme = theme
  syncThemeButton()
  try {
    localStorage.setItem("reader-theme", theme)
  } catch {}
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
  if (active) {
    renderer = startMatrixRain(context, darkTheme())
  } else {
    renderer.stop()
    renderer = undefined
  }
}

matrixButton.addEventListener("click", () => setRain(rain.hidden))
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !rain.hidden) setRain(false)
})
matrixButton.hidden = !context

const emailText = document.getElementById("contact-email")
if (emailText) {
  const compose = document.createElement("button")
  compose.type = "button"
  compose.className = "email-action"
  compose.textContent = emailText.textContent
  compose.title = "Compose an email"
  compose.addEventListener("click", () => {
    const address = compose.textContent.trim().replace(" at ", "@").replaceAll(" dot ", ".")
    window.location.href = `mailto:${address}`
  })
  emailText.replaceWith(compose)
}

const equations = document.querySelectorAll(".katex")
if (equations.length && typeof ResizeObserver !== "undefined") {
  const observer = new ResizeObserver(entries => {
    for (const { target } of entries) {
      target.tabIndex = target.scrollWidth > target.clientWidth ? 0 : -1
    }
  })
  for (const equation of equations) observer.observe(equation)
}
