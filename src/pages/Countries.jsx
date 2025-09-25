import { useEffect, useState } from "react"
import { fetchByRegion } from "../api/countriesApi"
import CountryCard from "../components/CountryCard"
import "./Countries.css"
import CloudsBackground from "../components/CloudsBackground"

const regions = ["EUROPE", "ASIA", "OCEANIA", "AMERICAS", "AFRICA"]

const Countries = () => {
  const [region, setRegion] = useState("Europe") 
  const [countries, setCountries] = useState([])  
  const [loading, setLoading] = useState(false)   
  const [error, setError] = useState(null)        

  // körs när sidan laddas eller när region ändras
  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchByRegion(region)
        setCountries(data)
      } catch (err) {
        setError("Could not load countries.")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [region])

  return (
    <>
      <CloudsBackground />
      <div className="app-container countries-container">
        <h2>Choose a region to learn more about🌍</h2>

      
        <div className="region-btns-box">
          {regions.map(r => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={`btn btn-brand ${region === r ? "active" : ""}`}
            >
              {r}
            </button>
          ))}
        </div>

        
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}

        
        <div className="countries-list">
          {countries.map(c => (
            <CountryCard key={c.name.common} country={c} />
          ))}
        </div>
      </div>
    </>
  )
}

export default Countries
