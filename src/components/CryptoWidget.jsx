import { useState, useEffect } from 'react';
import './CryptoWidget.css';

function CryptoWidget() {
  const [crypto, setCrypto] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock crypto data
    setTimeout(() => {
      const mockCrypto = [
        { id: 1, name: 'Bitcoin', symbol: 'BTC', price: 45230.50, change: +2.45 },
        { id: 2, name: 'Ethereum', symbol: 'ETH', price: 2840.25, change: -1.20 },
        { id: 3, name: 'Cardano', symbol: 'ADA', price: 0.58, change: +5.67 },
        { id: 4, name: 'Solana', symbol: 'SOL', price: 98.45, change: +3.21 }
      ];
      setCrypto(mockCrypto);
      setLoading(false);
    }, 700);
  }, []);

  if (loading) {
    return (
      <div className="widget crypto-widget">
        <h2>₿ Crypto Prices</h2>
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="widget crypto-widget">
      <h2>₿ Crypto Prices</h2>
      <div className="crypto-list">
        {crypto.map(coin => (
          <div key={coin.id} className="crypto-item">
            <div className="crypto-info">
              <span className="crypto-name">{coin.name}</span>
              <span className="crypto-symbol">{coin.symbol}</span>
            </div>
            <div className="crypto-details">
              <span className="crypto-price">${coin.price.toLocaleString()}</span>
              <span className={`crypto-change ${coin.change >= 0 ? 'positive' : 'negative'}`}>
                {coin.change >= 0 ? '+' : ''}{coin.change}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CryptoWidget;