import React from 'react';
import Dropdown from 'react-dropdown';
import 'react-dropdown/style.css';

const CustomDropdown = ({ currencies, selectedCurrency, onChange }) => {
    const options = currencies.map(currency => ({ value: currency, label: currency }));

    return (
        <Dropdown 
            options={options} 
            value={selectedCurrency} 
            onChange={(option) => {
                console.log("Dropdown selection changed:", option);
                onChange(option.value);
            }} 
            placeholder="Select a currency" 
        />
    );
};

export default CustomDropdown;
