import { useState } from 'react'
import Home from './Home'
import axios from 'axios'

function Adddoctor() {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [salary, setSalary] = useState('')

  const [newdoctor, setNewdoctor] = useState(null)
  const [refresh, setRefresh] = useState(false)

  async function handleform(e) {
    e.preventDefault()

    const formdata = {
      name,
      age,
      gender,
      specialization,
      salary
    }

    try {
      const response = await axios.post(
        'https://doc-back.onrender.com/doctors',
        formdata
      )

      setNewdoctor(response.data)

      setName('')
      setAge('')
      setGender('')
      setSpecialization('')
      setSalary('')
    } catch (error) {
      console.log(error)
    }
  }

  async function handleupdate(id) {
    const updateddata = {
      name: 'John',
      age: 24,
      gender: 'male',
      specialization: 'Heart',
      salary: 9000000
    }

    try {
      await axios.put(
        `https://doc-back.onrender.com/doctors/${id}`,
        updateddata
      )

      alert('Doctor Updated Successfully')

      setRefresh(!refresh)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <h1>Add Doctor</h1>

      <form onSubmit={handleform} className="formcontainer">
        <input
          type="text"
          className="textfield"
          value={name}
          placeholder="Enter Doctor Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          className="textfield"
          value={age}
          placeholder="Enter Age"
          onChange={(e) => setAge(e.target.value)}
        />

        <select
          className="textfield"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="" disabled>
            Select Gender
          </option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <input
          type="text"
          className="textfield"
          value={specialization}
          placeholder="Enter Specialization"
          onChange={(e) => setSpecialization(e.target.value)}
        />

        <input
          type="number"
          className="textfield"
          value={salary}
          placeholder="Enter Salary"
          onChange={(e) => setSalary(e.target.value)}
        />

        <button type="submit">ADD</button>
      </form>

      <Home
        newdoctor={newdoctor}
        refresh={refresh}
        handleupdate={handleupdate}
      />
    </div>
  )
}

export default Adddoctor