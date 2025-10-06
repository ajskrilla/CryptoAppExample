import React, { useEffect, useState } from 'react';

const CryptoRanges = () => {
    const [data, setData] = useState({ lowest: [], highest: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/crypto-ranges')
            .then(response => response.json())
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(error => console.error('Error fetching data:', error));
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h2>Lowest 25 Cryptocurrencies</h2>
            <ul>
                {data.lowest.map(crypto => (
                    <li key={crypto._id}>{crypto.currency}: {crypto.price}</li>
                ))}
            </ul>
            <h2>Highest 25 Cryptocurrencies</h2>
            <ul>
                {data.highest.map(crypto => (
                    <li key={crypto._id}>{crypto.currency}: {crypto.price}</li>
                ))}
            </ul>
        </div>
    );
};

export default CryptoRanges;
