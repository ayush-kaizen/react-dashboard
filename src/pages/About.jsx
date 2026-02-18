import './About.css';

function About() {
  return (
    <div className="about">
      <div className="about-content">
        <h1>About This Dashboard</h1>
        <p>
          This is a multi-widget dashboard built with React, showcasing modern
          web development practices including:
        </p>
        <ul>
          <li>Component composition</li>
          <li>React Router for navigation</li>
          <li>API integration (Weather, News, Crypto)</li>
          <li>Responsive design</li>
          <li>Clean, modular code structure</li>
        </ul>
        <h2>Built By</h2>
        <p>Ayush Kaizen - Day 25-28 of 70-day coding journey</p>
        <a 
          href="https://ayush-kaizen.github.io/" 
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-link"
        >
          View My Portfolio →
        </a>
      </div>
    </div>
  );
}

export default About;