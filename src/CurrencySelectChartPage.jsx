import React, { useState } from 'react';
import CustomDropdown from './components/Dropdown';
import '../styles/styles.css';

const CurrencySelectChartPage = () => {
    const [selectedCurrency, setSelectedCurrency] = useState('BTC');
    const currencies = ['BTC', 'ETH'];

    const handleChange = (selectedValue) => {
        console.log("Attempting to change currency to:", selectedValue);
        setSelectedCurrency(selectedValue);
    };

    return (
        <div className="app-container">
            <h2>Select a Currency</h2>
            <div className="dropdown-container">
                <CustomDropdown 
                    currencies={currencies} 
                    selectedCurrency={selectedCurrency} 
                    onChange={handleChange} 
                />
            </div>
            <p>Selected Currency: {selectedCurrency}</p>
        </div>
    );
};

export default CurrencySelectChartPage;


