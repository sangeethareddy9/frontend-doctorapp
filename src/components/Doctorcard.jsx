import './styles.css'
import { useNavigate } from 'react-router-dom'

function Doctorcard({
  name,
  specialization,
  gender,
  id,
  deletedoctor,
  handleupdate
}) {
  const navigate = useNavigate()

  return (
    <div className="doctorcard">
      <img
        src="https://cdn-icons-png.flaticon.com/512/387/387561.png"
        width="100"
        height="100"
        alt="doctor"
      />

      <h1>{name}</h1>

      <div>{specialization}</div>

      <p>{gender}</p>

      <button onClick={() => navigate(`/doctor/${id}`)}>
        View More
      </button>

      <button onClick={() => deletedoctor(id)}>
        Delete
      </button>

      <button onClick={() => handleupdate(id)}>
        Update
      </button>
    </div>
  )
}

export default Doctorcard