import { useState } from 'react';
import WeatherWidget from '../components/WeatherWidget';
import NewsWidget from '../components/NewsWidget';
import CryptoWidget from '../components/CryptoWidget';
import './Dashboard.css';

function Dashboard() {
  const [location, setLocation] = useState('London');

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="location-selector">
          <label>Location: </label>
          <select value={location} onChange={(e) => setLocation(e.target.value)}>
            <option value="London">London</option>
            <option value="New York">New York</option>
            <option value="Tokyo">Tokyo</option>
            <option value="Paris">Paris</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Sydney">Sydney</option>
          </select>
        </div>
      </div>

      <div className="widgets-grid">
        <WeatherWidget location={location} />
        <NewsWidget />
        <CryptoWidget />
      </div>
    </div>
  );
}

export default Dashboard;