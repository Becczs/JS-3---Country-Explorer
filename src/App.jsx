import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Countries from "./pages/Countries"
import CountryDetails from "./pages/CountryDetails"
import Collection from "./pages/Collection"
import Quiz from "./pages/Quiz"
import Layout from "./components/Layout"
import Leaderboard from "./pages/Leaderboard"

const App = () => {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          {/* Alla routes går via Layout */}
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/countries" element={<Countries />} />
            <Route path="/countries/:countryName" element={<CountryDetails />} />
            <Route path="/collection" element={<Collection />} />

            {/* VG-krav */}
            <Route path="/quiz" element={<Quiz/>} />
            <Route path="/leaderboard" element={<Leaderboard/>} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
