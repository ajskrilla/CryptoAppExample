import React, { useRef, useEffect } from 'react';
import Chart from 'chart.js/auto';

// Function to generate a random color
const getRandomColor = () => {
    return `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, 0.5)`;
};

const MoversChart = ({ data }) => {
    const canvasRef = useRef();

    useEffect(() => {
        if (data && data.length > 0 && canvasRef.current) {
            const ctx = canvasRef.current.getContext('2d');

            // Destroy the old chart instance if it exists
            if (window.myChart instanceof Chart) {
                window.myChart.destroy();
            }

            const labels = data.map(mover => mover.currency);
            const overallChangeData = data.map(mover => mover.overallChange);
            const shortTermChangeData = data.map(mover => mover.shortTermChange);

            window.myChart = new Chart(ctx, {
                type: 'bar',  // Use 'bar' type for comparison
                data: {
                    labels,
                    datasets: [
                        {
                            label: 'Overall Change (%)',
                            data: overallChangeData,
                            backgroundColor: getRandomColor(),
                        },
                        {
                            label: 'Short-Term Change (%)',
                            data: shortTermChangeData,
                            backgroundColor: getRandomColor(),
                        }
                    ]
                },
                options: {
                    scales: {
                        x: {
                            title: {
                                display: true,
                                text: 'Currency'
                            }
                        },
                        y: {
                            title: {
                                display: true,
                                text: 'Percentage Change (%)'
                            },
                            beginAtZero: true
                        }
                    }
                }
            });
        }
    }, [data]);

    return <canvas ref={canvasRef} width="1200" height="600"></canvas>;
};

export default MoversChart;
