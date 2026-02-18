import { useState, useEffect } from 'react';
import './NewsWidget.css';

function NewsWidget() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock news data
    setTimeout(() => {
      const mockNews = [
        { id: 1, title: 'React 19 Released with New Features', source: 'Tech News', time: '2 hours ago' },
        { id: 2, title: 'AI Breakthrough in Medical Research', source: 'Science Daily', time: '5 hours ago' },
        { id: 3, title: 'Global Markets Rally on Economic Data', source: 'Financial Times', time: '8 hours ago' },
        { id: 4, title: 'New Sustainable Energy Initiative Announced', source: 'Green Tech', time: '1 day ago' },
        { id: 5, title: 'SpaceX Successfully Launches Satellite', source: 'Space News', time: '1 day ago' }
      ];
      setNews(mockNews);
      setLoading(false);
    }, 600);
  }, []);

  if (loading) {
    return (
      <div className="widget news-widget">
        <h2>📰 Latest News</h2>
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="widget news-widget">
      <h2>📰 Latest News</h2>
      <div className="news-list">
        {news.map(article => (
          <div key={article.id} className="news-item">
            <h3>{article.title}</h3>
            <div className="news-meta">
              <span className="source">{article.source}</span>
              <span className="time">{article.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NewsWidget;