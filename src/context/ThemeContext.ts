import { createContext } from "react"

export type Theme = "cool" | "warm"

export type ThemeContextType = {
  theme: Theme
  toggleTheme: () => void
}

export const ThemeContext = createContext({} as ThemeContextType)