import { useContext } from "react"
import { CountryContext } from "../context/CountryContext"

const SaveToggleBtn = ({ country }) => {
  const { collection, toggleCountry } = useContext(CountryContext)

  const isSaved = collection.some(
    c => c.name.common === country.name.common
  )

  return (
    <button
      className={`btn ${isSaved ? "btn-secondary" : "btn-primary"}`}
      onClick={() => toggleCountry(country)}
    >
      {isSaved ? "Remove" : "Save"}
    </button>
  )
}

export default SaveToggleBtn
