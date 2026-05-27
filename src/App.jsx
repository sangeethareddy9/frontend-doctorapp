import Navbar from "./components/Navbar"
import Section from "./components/Section"

import Doctorcard from "./components/Doctorcard"
import Adddoctor from "./components/Adddoctor"
function App() {
  return (
    <div>
      <Navbar/>
      <Section/>
      <div className='doctorcontainer'>

      <Doctorcard name='San' specialization='psychology' gender='female'/>
      <Doctorcard name='Vidhya' specialization='heart' gender='female'/>
      <Doctorcard name='ram' specialization='muscles' gender='male'/>
      <Doctorcard name='vyshh' specialization='ENT' gender='female'/>
      <Doctorcard name='Deekshith' specialization='cardio' gender='male'/>
      
      </div>
      <Adddoctor/>
    </div>
  )
}

export default App