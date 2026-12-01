"use client"

import { useEffect, useState } from "react"

import { useTranslation } from "@lib/context/translation-context"
import { THEME_COLORS } from "@lib/util/theme-colors"
import { Moon, Sun } from "lucide-react"

type Theme = "light" | "dark"

const applyTheme = (theme: Theme) => {
  const root = document.documentElement
  // Switch every surface in the same frame. Without this the body fades
  // while cards and borders flip instantly, which looks broken.
  root.classList.add("no-transitions")
  requestAnimationFrame(() =>
    requestAnimationFrame(() => root.classList.remove("no-transitions"))
  )
  root.classList.toggle("dark", theme === "dark")
  root.setAttribute("data-mode", theme)
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme])
  try {
    localStorage.setItem("theme", theme)
  } catch (e) {
    // localStorage unavailable (private mode, etc.) — theme just won't persist
  }
}

const ThemeToggle = ({ className = "" }: { className?: string }) => {
  const { t } = useTranslation()
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light")
  }, [])

  if (!theme) {
    return <div className={`h-11 w-11 ${className}`} aria-hidden="true" />
  }

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark"
    setTheme(next)
    applyTheme(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t(theme === "dark" ? "Switch to light mode" : "Switch to dark mode")}
      data-testid="theme-toggle"
      className={`flex items-center justify-center h-11 w-11 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus text-surface-on-variant hover:text-surface-on hover:bg-surface-container-high transition-colors ${className}`}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}

export default ThemeToggle
