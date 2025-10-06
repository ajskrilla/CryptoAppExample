import React, { useState, useEffect } from 'react';
import CryptoChart from './CryptoChart';

const CryptoRangesPage = () => {
    const [rangeData, setRangeData] = useState({ lowest: [], highest: [] });

    useEffect(() => {
        fetch('/api/crypto-ranges')
            .then(response => response.json())
            .then(data => {
                setRangeData({
                    lowest: data.lowest,
                    highest: data.highest
                });
                console.log('Range data fetched:', data);
            })
            .catch(error => {
                console.error('Error fetching crypto ranges:', error);
            });
    }, []);

    if (!rangeData.lowest.length || !rangeData.highest.length) {
        return <div>Loading...</div>;
    }

    return (
        <div className="app-container">
            <h1>Crypto Ranges</h1>
            <CryptoChart data={rangeData.lowest} title="Lowest 25 Cryptocurrencies" />
            <CryptoChart data={rangeData.highest} title="Highest 25 Cryptocurrencies" />
        </div>
    );
};

export default CryptoRangesPage;
