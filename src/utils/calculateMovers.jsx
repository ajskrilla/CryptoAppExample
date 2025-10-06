
export const calculateMovers = (data, shortTermWindow = 1) => {
    return data.map(currencyData => {
        const sortedEntries = currencyData.entries.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
        const firstEntry = sortedEntries[0];
        const lastEntry = sortedEntries[sortedEntries.length - 1];
        const shortTermEntry = sortedEntries[sortedEntries.length - 1 - shortTermWindow] || firstEntry;

        const overallChange = ((lastEntry.price - firstEntry.price) / firstEntry.price) * 100;
        const shortTermChange = ((lastEntry.price - shortTermEntry.price) / shortTermEntry.price) * 100;

        return {
            currency: currencyData.currency,
            overallChange,
            shortTermChange,
            currentPrice: lastEntry.price,
        };
    }).sort((a, b) => Math.abs(b.overallChange) - Math.abs(a.overallChange));
};
