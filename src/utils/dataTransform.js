// Utility function to generate a random color
const getRandomColor = () => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

// Updated utility function to transform and filter data
export const transformDataForChart = (rawData) => {
  // Sort data by price in ascending order
  const sortedByPrice = rawData.sort((a, b) => a.price - b.price);

  // Slice to get the lowest and highest 25 entries
  const lowest25 = sortedByPrice.slice(0, 25);
  const highest25 = sortedByPrice.slice(-25);

  // Function to transform a subset of data to chart format, with color and label
  const toChartData = (data) => {
    return {
      datasets: data.map(currency => ({
        label: currency.currency,
        data: [{
          x: new Date(currency.timestamp),
          y: currency.price
        }],
        borderColor: getRandomColor(),  // Assign a random color
        backgroundColor: getRandomColor(),  // Same or different random color
        fill: false,
        showLine: false, // Set to false if you don't want lines between points
        pointRadius: 5  // Adjust point size
      }))
    };
  };

  // Combine the two subsets into one object for charting
  return {
    ...toChartData(lowest25),
    ...toChartData(highest25)
  };
};
