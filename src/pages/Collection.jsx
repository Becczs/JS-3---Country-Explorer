import { useContext, useRef } from "react"
import { Link } from "react-router-dom"
import { CountryContext } from "../context/CountryContext"
import CountryCard from "../components/CountryCard"
import "./Collection.css"

const Collection = () => {
  //hämta alla sparade länder från context
  const { collection } = useContext(CountryContext)
  //styra karusellen
  const carouselRef = useRef(null)

  //funktion för att scrolla vänster o höger
  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 220
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="collection-container">
      <h2>My Collection</h2>

      {collection.length === 0 ? (
        <div className="collection-empty">
          <p>No saved countries yet.</p>
          <Link to="/countries" className="btn btn-primary">
            Browse countries
          </Link>
        </div>
      ) : (
        <div className="carousel-wrapper">
          <button className="carousel-btn left" onClick={() => scroll("left")}>‹</button>

          <div className="collection-carousel" ref={carouselRef}>
            {collection.map(c => (
                <CountryCard 
                key={c.name.common} 
                country={c} 
                showSaveButton // visa savetogglebtn
              />
            ))}
          </div>

          <button className="carousel-btn right" onClick={() => scroll("right")}>›</button>
          <div className="fade fade-left"></div>
          <div className="fade fade-right"></div>
        </div>
      )}
    </div>
  )
}

export default Collection
