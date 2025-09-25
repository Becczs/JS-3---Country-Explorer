import { useNavigate } from "react-router-dom"

const BackBtn = ({ label = "← Back" }) => {
  const navigate = useNavigate()

  return (
    <button
      className="btn btn-outline back-btn"
      onClick={() => navigate(-1)}
    >
      {label}
    </button>
  )
}

export default BackBtn
