import { Link } from "react-router-dom"
import "./CountryCard.css"
import SaveToggleBtn from "./SaveToggleBtn"

const CountryCard = ({ country, showSaveButton = false }) => {
  return (
    <div className="country-card">
      <Link to={`/countries/${encodeURIComponent(country.name.common)}`}>
        <img
          src={country.flags?.png || country.flags?.svg}
          alt={country.name?.common}
          className="country-flag"
        />
        <h3 className="country-name">{country.name.common}</h3>
      </Link>

      {showSaveButton && <SaveToggleBtn country={country} />}
    </div>
  )
}

export default CountryCard
