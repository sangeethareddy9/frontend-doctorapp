import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [details, setDetails] = useState(null);

  async function fetchdata() {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=YOUR_API_KEY`
      );

      setDetails(response.data);
    } catch (error) {
      alert("City not found");
      console.log(error);
    }
  }

  return (
    <div>
      <h1>Weather App</h1>

      <input
        type="text"
        className="textfield"
        value={city}
        placeholder="Enter City Name"
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={fetchdata}>
        Get Weather
      </button>

      {details && (
        <div>
          <h2>{details.name}</h2>
          <h3>Temperature: {details.main.temp}°C</h3>
          <h3>Humidity: {details.main.humidity}%</h3>
          <h3>Condition: {details.weather[0].main}</h3>
        </div>
      )}
    </div>
  );
}

export default Weather;