import { createContext, useState, useEffect } from "react"

export const CountryContext = createContext()

// ladda sparade länder från localStorage
const loadCollection = () => {
  try {
    const raw = localStorage.getItem("collection")
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const CountryProvider = ({ children }) => {
  // sparade länder
  const [collection, setCollection] = useState(loadCollection())

  // lägg till/ta bort land 
  const toggleCountry = (country) => {
    setCollection(prev => {

      const exists = prev.some(c => c.name.common === country.name.common)

      if (exists) {
        return prev.filter(c => c.name.common !== country.name.common)
      } else {
        return [...prev, country]
      }
    })
  }

  // Spara till localStorage när collection ändras
  useEffect(() => {
    localStorage.setItem("collection", JSON.stringify(collection))
  }, [collection])


  return (
    <CountryContext value={{ collection, toggleCountry }}>
      {children}
    </CountryContext>
  )
}

export default CountryProvider
