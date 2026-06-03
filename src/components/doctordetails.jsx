import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

function Doctordetails() {
  const { id } = useParams()
  const [doctor, setDoctor] = useState(null)

  async function fetchdata() {
    try {
      const response = await axios.get(
        `https://doc-back.onrender.com/doctors/${id}`
      )

      setDoctor(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchdata()
  }, [])

  return (
    <div>
      <h1>Doctor Details</h1>

      {doctor && (
        <>
          <h2>Name: {doctor.name}</h2>
          <h2>Gender: {doctor.gender}</h2>
          <h2>Salary: {doctor.salary}</h2>
          <h2>Specialization: {doctor.specialization}</h2>
          <h2>Age: {doctor.age}</h2>
        </>
      )}
    </div>
  )
}

export default Doctordetails