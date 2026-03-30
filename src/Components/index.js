import React, { useState, useEffect } from 'react';
import './index.css'; 

function WeatherApi() {
  const [imp, setImp] = useState("");
  const [data1, setData1] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchapi = async (city) => {
    if (!city?.trim()) {
      setError("");
      return;
    }
    setLoading(true);
    setError("");
    try {
      
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=2d6f74acbcd1189b33efc9db73ab739f`
      );
      const data = await res.json();
      if (data.cod !== 200) {
        throw new Error(data.message || "City not found");
      }
      setData1(data);
    } catch (err) {
      setError(err.message);
      setData1(null);
    } finally {
      setLoading(false);
    }
  };

  const handlingsubmit = () => {
    fetchapi(imp);
  };

  useEffect(() => {
    fetchapi(imp);
  }, []);

  return (
    <div className="weather-container">
      <h2>🌤️ Weather App</h2>
      <div className="input-group">
        <input 
          type="text" 
          value={imp}
          onChange={(e) => setImp(e.target.value)}
          placeholder="Enter City"
        />
        <button onClick={handlingsubmit}>Get Weather</button>
      </div>

      {loading && <div className="loading">⏳ Loading weather...</div>}
      {error && <div className="error">❌ {error}</div>}
      
      {data1 && (
        <div className="weather-info">
          <div className="city-header">
            <h3>{data1.name}, {data1.sys.country}</h3>
          </div>
          <div className="weather-item">
            <span className="weather-label">🌡️ Temperature</span>
            <span className="weather-value">{Math.round(data1.main.temp)}°C</span>
          </div>
          <div className="weather-item">
            <span className="weather-label">💨 Feels Like</span>
            <span className="weather-value">{Math.round(data1.main.feels_like)}°C</span>
          </div>
          <div className="weather-item">
            <span className="weather-label">💧 Humidity</span>
            <span className="weather-value">{data1.main.humidity}%</span>
          </div>
          <div className="weather-item">
            <span className="weather-label">🌬️ Wind Speed</span>
            <span className="weather-value">{data1.wind?.speed || 0} m/s</span>
          </div>
          <div className="weather-item">
            <span className="weather-label">☁️ Description</span>
            <span className="weather-value">{data1.weather[0].description}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default WeatherApi;