// src/HomePage.jsx

import React, { useState, useEffect } from 'react';
import MoversChart from './Charts/MoversChart';  
import { calculateMovers } from './utils/calculateMovers'; 

const HomePage = ({ dataEndpoint }) => {
    const [moversData, setMoversData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(dataEndpoint);
                const data = await response.json();
                
                const movers = calculateMovers(data);
                setMoversData(movers);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, [dataEndpoint]);

    return (
        <div>
            <h1>Biggest Movers</h1>
            <MoversChart data={moversData} />
        </div>
    );
};

export default HomePage;
