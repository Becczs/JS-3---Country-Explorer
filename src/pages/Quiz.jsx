import { useState, useEffect } from "react"
import { fetchByRegion } from "../api/countriesApi"
import "./Quiz.css"
import { useNavigate } from "react-router-dom"

const regions = ["Europe", "Asia", "Oceania", "Americas", "Africa"]

const Quiz = () => {
  
  const [username, setUsername] = useState("")          
  const [region, setRegion] = useState("")              
  const [started, setStarted] = useState(false)       
  const [countries, setCountries] = useState([])        
  const [currentQuestion, setCurrentQuestion] = useState(0) 
  const [score, setScore] = useState(0)                 
  const [answer, setAnswer] = useState("")              
  const [feedback, setFeedback] = useState(null)        
  const [answered, setAnswered] = useState(false)       

  const navigate = useNavigate()

  // hämta länder vid start och slumpa 15 frågor
  useEffect(() => {
    if (started && region) {
      fetchByRegion(region).then(data => {
        const shuffled = [...data].sort(() => 0.5 - Math.random()) 
        setCountries(shuffled.slice(0, 15))
      })
    }
  }, [started, region])

  // starta quiz
  const handleStart = (e) => {
    e.preventDefault()
    if (username && region) {
      setStarted(true)
    }
  }

  // när svar skickas in
  const handleSubmitAnswer = (e) => {
    e.preventDefault()
    if (answered) return

    const correct = countries[currentQuestion].name.common.toLowerCase()
    if (answer.trim().toLowerCase() === correct) {
      setScore(score + 1)
      setFeedback({ text: "Correct!", type: "correct" })
    } else {
      setFeedback({
        text: `Wrong! Correct answer is ${countries[currentQuestion].name.common}`,
        type: "wrong"
      })
    }
    setAnswered(true) // lås input o visa Nextbtn
  }

  
  const handleNext = () => {
    if (currentQuestion + 1 < countries.length) {
      
      setCurrentQuestion(currentQuestion + 1)
      setAnswer("")
      setFeedback(null)
      setAnswered(false)
    } else {
      
      saveResult()
      navigate("/leaderboard")
    }
  }

  // spara resultat i localStorage
  const saveResult = () => {
    const newResult = { username, region, score }
    const stored = JSON.parse(localStorage.getItem("quizResults") || "[]")
    stored.push(newResult)
    localStorage.setItem("quizResults", JSON.stringify(stored))
  }


  // startformulär 
  if (!started) {
    return (
      <div className="quiz-container">
        <h2>Geography Challenge!</h2>
        <form className="quiz-form" onSubmit={handleStart}>
          <label>
            Username:
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>

          <label>
            Region:
            <select value={region} onChange={(e) => setRegion(e.target.value)}>
              <option value="">select region</option>
              {regions.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </label>

          <button type="submit" className="btn btn-primary">
            Start Quiz
          </button>
        </form>
      </div>
    )
  }

  // om frågprna int laddats in ännu
  if (countries.length === 0) {
    return <p>Loading questions...</p>
  }

  
  const currentCountry = countries[currentQuestion]

  return (
    <div className="quiz-container">
      <h2>Question {currentQuestion + 1} / {countries.length}</h2>
      <img src={currentCountry.flags.png} alt="flag" className="quiz-flag" />

      <form onSubmit={handleSubmitAnswer} className="quiz-answer-form">
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="What country is this?"
          disabled={answered}
        />
        <button type="submit" className="btn btn-secondary" disabled={answered}>
          Submit
        </button>
      </form>

    
      {feedback && (
        <div className="quiz-feedback-row">
          <p className={`quiz-feedback ${feedback.type}`}>{feedback.text}</p>
          <button onClick={handleNext} className="btn btn-outline btn-next">
            Next →
          </button>
        </div>
      )}
    </div>
  )
}

export default Quiz
