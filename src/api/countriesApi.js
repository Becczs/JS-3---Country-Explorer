const BASE_URL = "https://restcountries.com/v3.1"
const FIELDS = "name,flags,currencies,population,maps"

export const fetchByRegion = async (region) => {
  const res = await fetch(`${BASE_URL}/region/${region}?fields=name,flags`)
  if (!res.ok) throw new Error("Could not fetch countries by region")
  return res.json()
}

export const fetchByName = async (countryName) => {
  const res = await fetch(
    `${BASE_URL}/name/${encodeURIComponent(countryName)}?fullText=true&fields=${FIELDS}`
  )
  if (!res.ok) throw new Error("Could not fetch country by name")
  const data = await res.json()
  return data[0]
}
