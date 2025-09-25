
import { Link } from "react-router-dom"
import "../index.css"
import "./Home.css"

const Home = () => {
  return (
    <>
        <div className="app-container home-page">
          <div className="home-container">
            <h1>Country Explorer</h1>
            <p className="catchphrase">
              Learn, collect and challenge yourself with the world’s countries
            </p>
            <div className="home-links">
              <Link to="/countries" className="btn btn-brand">Study countries</Link>
              <Link to="/collection" className="btn btn-brand">Collection</Link>
              <Link to="/quiz" className="btn btn-brand">Quiz</Link>
              <Link to="/leaderboard" className="btn btn-brand">Leaderboard</Link>
            </div>
          </div>
        </div>
      </>
  )
}

export default Home
