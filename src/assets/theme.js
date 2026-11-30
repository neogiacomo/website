try {
  const theme = localStorage.getItem("reader-theme")
  if (theme === "dark" || theme === "light") document.documentElement.dataset.theme = theme
} catch {}
