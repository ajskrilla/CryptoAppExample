import React, { useRef, useEffect, useState } from 'react';
import Chart from 'chart.js/auto';
import 'chartjs-adapter-date-fns'; // Import the adapter for time series

// Function to generate a random color
const getRandomColor = () => {
    return `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, 0.5)`;
};

const CryptoChart = ({ title }) => {
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const canvasRef = useRef();

    // Fetch data based on URL query parameter
    useEffect(() => {
        const fetchData = async () => {
            const params = new URLSearchParams(window.location.search);  // Get query parameters
            const currency = params.get('currency');  // Extract the 'currency' param from the query

            if (!currency) {
                setError("No currency provided in the query.");
                return;
            }

            try {
                const response = await fetch(`/api/cryptos?currency=${currency}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                const result = await response.json();
                setData(result.data);  // Assuming API returns data in a 'data' field
            } catch (err) {
                console.error('Error fetching data:', err);
                setError('Error fetching chart data');
            }
        };

        fetchData();
    }, []);

    // Render chart when data changes
    useEffect(() => {
        if (data.length > 0 && canvasRef.current) {
            const ctx = canvasRef.current.getContext('2d');

            // Destroy the old chart instance if it exists
            if (window.myChart instanceof Chart) {
                window.myChart.destroy();
            }

            // Process the API response to extract currency and its entries
            const currencyData = data.map(item => ({
                label: item.currency,
                data: item.entries.map(entry => ({
                    x: new Date(entry.timestamp),
                    y: entry.price
                }))
            }));

            const datasets = currencyData.map(currency => {
                let previousPrice = null;

                // Calculate percentage change between data points
                const dataWithChange = currency.data.map((item, index) => {
                    let change = null;
                    if (index > 0 && previousPrice != null) {
                        change = ((item.y - previousPrice) / previousPrice) * 100; // Percentage change calculation
                    }
                    previousPrice = item.y;
                    return { ...item, change };
                });

                return {
                    label: currency.label,
                    data: dataWithChange,
                    backgroundColor: getRandomColor(),
                    borderColor: getRandomColor(),
                    borderWidth: 1,
                    fill: false,
                    tension: 0.1, // Adds slight curvature between points
                };
            });

            window.myChart = new Chart(ctx, {
                type: 'line',  // Use 'line' type for time series data
                data: {
                    datasets
                },
                options: {
                    scales: {
                        x: {
                            type: 'time',
                            time: {
                                unit: 'minute', // Show time by minute; adjust as needed (e.g., 'second', 'hour')
                                tooltipFormat: 'MMM d, yyyy, h:mm:ss a', // Format the tooltip time display
                                displayFormats: {
                                    minute: 'MMM d, yyyy, h:mm a', // Format for display labels on the x-axis
                                    hour: 'MMM d, yyyy, h a', // Format for hours, if applicable
                                }
                            }
                        },
                        y: {
                            beginAtZero: false
                        }
                    },
                    plugins: {
                        tooltip: {
                            callbacks: {
                                label: function (context) {
                                    const label = context.dataset.label || '';
                                    const value = context.parsed.y;
                                    const change = context.raw.change;
                                    let changeText = '';
                                    if (change != null) {
                                        const sign = change > 0 ? '+' : '';  // Add '+' sign for positive changes
                                        changeText = ` (${sign}${change.toFixed(2)}%)`;
                                    }
                                    return `${label}: $${value}${changeText}`;
                                }
                            }
                        }
                    }
                }
            });
        }
    }, [data]);  // Dependency array includes data to update the chart when it changes

    // Render loading or error state
    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <h2>{title}</h2>
            <canvas ref={canvasRef} width="1200" height="800"></canvas>
        </div>
    );
};

export default CryptoChart;

