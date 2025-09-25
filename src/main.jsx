import { StrictMode } from "react"
import {createRoot} from "react-dom/client"
import App from "./App"
import CountryProvider from "./context/CountryContext"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CountryProvider>
      <App />
    </CountryProvider>
  </StrictMode>
)
