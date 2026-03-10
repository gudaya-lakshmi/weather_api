import React, { useState } from "react";
import axios from "axios";
import "./Weather.css";

const Weather = () => {

  const [city, setCity] = useState("guntur");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const apiKey = "0af7980c062b3b2658b7485aa73c30b9";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!city) return;

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      setWeather(response.data);
      setError(null);

    } catch (err) {
      setError("City not found");
      setWeather(null);
    }
  };

  return (
    <div className="weather-app">

      <h1>Weather App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button type="submit">Get Weather</button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {weather && (
        <div className="weather-data">
          <h2>{weather.name}</h2>

          <p>Temperature: {weather.main.temp}°C</p>

          <p>Humidity: {weather.main.humidity}%</p>

          <p>Weather: {weather.weather[0].description}</p>
        </div>
      )}

    </div>
  );
};

export default Weather;