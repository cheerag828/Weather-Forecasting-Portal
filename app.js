import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const fetchWeather = async () => {
    const res = await fetch(`http://localhost:5000/weather/${city}`);
    const result = await res.json();
    setData(result);
  };

  return (
    <div className="app">
      <h1>Weather Forecasting Portal</h1>
      <input onChange={e => setCity(e.target.value)} placeholder="Enter city" />
      <button onClick={fetchWeather}>Search</button>

      {data && (
        <div className="card">
          <h2>{data.name}</h2>
          <p>Temperature: {data.main.temp}°C</p>
          <p>Humidity: {data.main.humidity}%</p>
          <p>Wind: {data.wind.speed} m/s</p>
          <p>{data.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
