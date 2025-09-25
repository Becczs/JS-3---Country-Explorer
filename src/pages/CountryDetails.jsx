import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { fetchByName } from "../api/countriesApi"
import SaveToggleBtn from "../components/SaveToggleBtn"
import "./CountryDetails.css"

const CountryDetails = () => {
  const { countryName } = useParams()
  const [country, setCountry] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchByName(countryName)
        setCountry(data)
      } catch (err) {
        console.error("Failed to load country:", err)
      }
    }
    load()
  }, [countryName])

  if (!country) {
    return (
      <div className="details-container">
        <p>Loading...</p>
      </div>
    )
  }



  return (
    <div className="details-container">
      <div className="details-card">
        <img
          src={country.flags.png}
          alt={country.name.common}
          className="details-flag"
        />
        <h1 className="details-name">{country.name.common}</h1>
        <p>
          <strong>Currency: </strong>  
          {country.currencies 
          ? Object.values(country.currencies)[0].name // visa första valuta
          : "—"}
        </p>
        <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
        <p>
          <a
            href={country.maps.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on Map
          </a>
        </p>

        <SaveToggleBtn country={country} />
      </div>

      <Link
        to="/collection"
        className="btn btn-secondary details-collection-link"
      >
        Go to my collection →
      </Link>
    </div>
  )
}

export default CountryDetails
