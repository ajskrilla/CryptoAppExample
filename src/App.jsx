import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import CryptoChartPage from './CryptoChartPage'; // Component for rendering charts
import CryptoRangesPage from './CryptoRangesPage';
import CurrencySelectChartPage from './CurrencySelectChartPage';
import HomePage from './HomePage'; // Import the new HomePage component
import ErrorBoundary from './error/ErrorBoundary';

const App = () => {
    return (
        <Router>
            <div className="app-container">
                <h1>CryptoDashBoardHackerManPlace</h1>
                <nav>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/top10">Top 10 Cryptos</Link></li>
                        <li><Link to="/bottom10">Bottom 10 Cryptos</Link></li>
                        <li><Link to="/crypto-ranges">Crypto Ranges</Link></li>
                    </ul>
                </nav>
                <ErrorBoundary>
                    <Routes>
                        <Route path="/" element={<CurrencySelectChartPage />} />
                        <Route path="/top10" element={<CryptoChartPage endpoint="/api/top10" title="Top 10 Cryptocurrencies" />} />
                        <Route path="/bottom10" element={<CryptoChartPage endpoint="/api/bot10" title="Bottom 10 Cryptocurrencies" />} />
                        <Route path="/crypto-ranges" element={<CryptoRangesPage endpoint="/api/crypto-ranges" title="Crypto Ranges" />} />
                        <Route path="/cryptos" element={<CryptoChartPage endpoint="/api/cryptos" title="ALL MOTHERFUCKIN CRYPTOS" />} />
                    </Routes>
                </ErrorBoundary>
            </div>
        </Router>
    );
};

export default App;



