import { ThemeProvider } from "./context/ThemeProvider"
import { Header } from "./components/Header"
import { Home } from "./pages/Home"
import "./styles/global.css"

function App() {
  return (
    <ThemeProvider>
      <Header />
      <Home />
    </ThemeProvider>
  )
}

export default App