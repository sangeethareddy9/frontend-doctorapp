import { useState } from "react";
import { Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Section from "./components/Section";
import Adddoctor from "./components/Adddoctor";
import Doctordetails from "./components/Doctordetails";
import Footer from "./components/Footer";
// import Weather from "./components/Weather";

function App() {
  const [islogin, setislogin] = useState(false);

  return (
    <div>
      <Navbar />

      <div style={{ textAlign: "center", margin: "20px" }}>
        <button onClick={() => setislogin(true)}>
          Click to Login
        </button>
      </div>

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={<Section />}
        />

        {/* Protected Route */}
        <Route
          path="/add-doctor"
          element={
            islogin ? (
              <Adddoctor />
            ) : (
              <h1 style={{ textAlign: "center" }}>
                Please Login
              </h1>
            )
          }
        />

        {/* Doctor Details Page */}
        <Route
          path="/doctor/:id"
          element={<Doctordetails />}
        />

        {/* Weather App Route (Optional) */}
        {/* <Route
          path="/weather"
          element={<Weather />}
        /> */}
      </Routes>

      <Footer />
    </div>
  );
}

export default App;