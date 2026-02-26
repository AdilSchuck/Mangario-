import { useState, useEffect } from "react"
import type { ReactNode } from "react"
import { ThemeContext } from "./ThemeContext"
import type { Theme } from "./ThemeContext"

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("cool")

  function toggleTheme() {
    setTheme(prev => (prev === "cool" ? "warm" : "cool"))
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}