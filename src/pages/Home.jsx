import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to Your Personal Dashboard</h1>
        <p>Track weather, news, and crypto prices in one place</p>
        <a href="/dashboard" className="cta-button">Go to Dashboard →</a>
      </div>
    </div>
  );
}

export default Home;