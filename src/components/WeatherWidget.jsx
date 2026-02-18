import { useState, useEffect } from 'react';
import './WeatherWidget.css';

function WeatherWidget({ location }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call with mock data
    setLoading(true);
    setTimeout(() => {
      const mockWeather = {
        London: { temp: 15, condition: 'Cloudy', humidity: 65, wind: 12 },
        'New York': { temp: 22, condition: 'Sunny', humidity: 45, wind: 8 },
        Tokyo: { temp: 18, condition: 'Rainy', humidity: 75, wind: 15 },
        Paris: { temp: 16, condition: 'Partly Cloudy', humidity: 60, wind: 10 },
        Mumbai: { temp: 32, condition: 'Hot', humidity: 80, wind: 5 },
        Sydney: { temp: 25, condition: 'Clear', humidity: 50, wind: 18 }
      };
      setWeather(mockWeather[location] || mockWeather['London']);
      setLoading(false);
    }, 500);
  }, [location]);

  if (loading) {
    return (
      <div className="widget weather-widget">
        <h2>🌤️ Weather</h2>
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="widget weather-widget">
      <h2>🌤️ Weather in {location}</h2>
      <div className="weather-info">
        <div className="temperature">{weather.temp}°C</div>
        <div className="condition">{weather.condition}</div>
        <div className="details">
          <div className="detail-item">
            <span>💧 Humidity</span>
            <span>{weather.humidity}%</span>
          </div>
          <div className="detail-item">
            <span>💨 Wind</span>
            <span>{weather.wind} km/h</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherWidget;