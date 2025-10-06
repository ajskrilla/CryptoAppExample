import React, { useState, useEffect } from 'react';
import CryptoChart from './CryptoChart';

const CryptoChartPage = ({ endpoint, title }) => {
    const [data, setData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(endpoint);
                const data = await response.json();
                setData(data);
                console.log(`${title} data fetched:`, data);
            } catch (error) {
                console.error(`Error fetching ${title}:`, error);
            }
        };

        fetchData();
    }, [endpoint, title]); // Dependencies to re-run the effect when endpoint or title changes

    if (!data) {
        return <div>Loading {title}...</div>;
    }

    return (
        <div>
            <h2>{title}</h2>
            <CryptoChart data={data} title={title} />
        </div>
    );
};

export default CryptoChartPage;
