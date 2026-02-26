import { useContext } from "react"
import { ThemeContext } from "../context/ThemeContext"

export function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <header className="header">
      <h1>MANGARIO </h1>

      <button onClick={toggleTheme} className="theme-button">
        Tema: {theme === "cool" ? "Dark Blue ❄️" : "Warm Red 🔥"}
      </button>
    </header>
  )
}