import { useEffect, useState } from "react"
import "./Leaderboard.css"
import { Link } from "react-router-dom"

const regions = ["Europe", "Asia", "Oceania", "Americas", "Africa"]

const Leaderboard = () => {
  const [results, setResults] = useState([])

  // hämta resultat från localStorage vid laddning
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("quizResults") || "[]")
    setResults(stored)
  }, [])

  //resultat för region, högst poöng först
  const getResultsByRegion = (region) => {
    return results
      .filter(r => r.region === region)
      .sort((a, b) => b.score - a.score)
  }

  //om inga resultat finns
  if (results.length === 0) {
  return (
    <div className="leaderboard-container">
      <h2>Leaderboard</h2>
      <p>No results yet..</p>
      <Link to="/quiz" className="btn btn-brand">
        Go play a quiz
      </Link>
    </div>
  )
}
  //visa leaderboard
  return (
    <div className="leaderboard-container">
      <h2>Leaderboard</h2>

      <div className="leaderboard-content">
        {regions.map(region => {
          const regionResults = getResultsByRegion(region)

          return (
            <div key={region} className="leaderboard-section">
              <h3>{region}</h3>

              {regionResults.length === 0 ? (
                <p className="empty">No results yet.</p>
              ) : (
                <ul>
                  {regionResults.map((r, i) => (
                    <li key={i}>
                      <strong>{r.username}</strong>: {r.score} points
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Leaderboard
