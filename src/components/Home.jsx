import { useEffect, useState } from "react";
import Doctorcard from "./Doctorcard";
import axios from "axios";

function Home({ newdoctor, handleupdate }) {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("");

  async function fetchdata() {
    try {
      const response = await fetch(
        "https://doc-back.onrender.com/doctors"
      );

      const finaldata = await response.json();

      setDoctors(finaldata);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchdata();
  }, []);

  useEffect(() => {
    fetchdata();
  }, [newdoctor]);

  const filterdata = doctors.filter((val) => {
    return (
      val.name.toLowerCase().includes(search.toLowerCase()) &&
      (specialization === "" ||
        specialization === val.specialization)
    );
  });

  async function deletedoctor(id) {
    try {
      await axios.delete(
        `https://doc-back.onrender.com/doctors/${id}`
      );

      fetchdata();
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <div className="filters">
        <input
          type="text"
          value={search}
          placeholder="Search your doctor"
          className="textfield"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={specialization}
          onChange={(e) =>
            setSpecialization(e.target.value)
          }
        >
          <option value="">All Specializations</option>
          <option value="Muscles">Muscles</option>
          <option value="Heart">Heart</option>
          <option value="Bones">Bones</option>
        </select>
      </div>

      <div className="doctorcontainer">
        {filterdata.length > 0 ? (
          filterdata.map((val) => (
            <Doctorcard
              key={val.id}
              id={val.id}
              name={val.name}
              gender={val.gender}
              specialization={val.specialization}
              deletedoctor={deletedoctor}
              handleupdate={handleupdate}
            />
          ))
        ) : (
          <h2>No Doctors Found</h2>
        )}
      </div>
    </div>
  );
}

export default Home;