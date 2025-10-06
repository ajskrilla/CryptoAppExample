const express = require('express');
const router = express.Router();
const Database = require('../serverUtils/util.js');  // Ensure this path is correct

// Route to test database connection
router.get('/test-db', (req, res) => {
    const status = Database.testConnection();
    res.send(`Database Connection Status: ${status}`);
});

router.get('/crypto-ranges', async (req, res) => {
    try {
        const Crypto = Database.getModel(); // Get the Crypto model

        // First, find the top 25 unique currencies by their highest prices
        const top25Currencies = await Crypto.aggregate([
            { $sort: { price: -1 } },
            { $group: {
                _id: "$currency",
                maxPrice: { $first: "$price" }
            }},
            { $sort: { maxPrice: -1 } },
            { $limit: 25 }
        ]);

        // First, find the bottom 25 unique currencies by their lowest prices
        const bottom25Currencies = await Crypto.aggregate([
            { $sort: { price: 1 } },
            { $group: {
                _id: "$currency",
                minPrice: { $first: "$price" }
            }},
            { $sort: { minPrice: 1 } },
            { $limit: 25 }
        ]);

        // Convert the results to a list of currency names
        const topCurrencyNames = top25Currencies.map(currency => currency._id);
        const bottomCurrencyNames = bottom25Currencies.map(currency => currency._id);

        // Fetch all entries for these top 25 currencies
        const highest25 = await Crypto.find({ currency: { $in: topCurrencyNames } })
            .sort({ currency: 1, timestamp: -1 });

        // Fetch all entries for these bottom 25 currencies
        const lowest25 = await Crypto.find({ currency: { $in: bottomCurrencyNames } })
            .sort({ currency: 1, timestamp: -1 });

        res.json({
            lowest: lowest25,
            highest: highest25
        });
    } catch (error) {
        res.status(500).send({ message: "Error accessing the database", error: error });
    }
});

router.get('/cryptos', async (req, res) => {
    try {
        const { currency } = req.query; // Retrieve the currency from query parameters
        const Crypto = Database.getModel(); // Get the Crypto model

        let pipeline = [];
        if (currency) {
            pipeline.push({ $match: { currency: currency } }); // Add match stage only if currency is provided
        }

        // Continue with the aggregation to group by currency and collect all relevant data
        pipeline.push(
            { 
                $group: {
                    _id: "$currency",
                    entries: { 
                        $push: {
                            price: "$price",
                            timestamp: "$timestamp"
                        }
                    }
                }
            },
            { $sort: { "_id": 1 } }  // Sort by currency name
        );

        const groupedPrices = await Crypto.aggregate(pipeline);

        // Optionally, transform the data to a more friendly structure
        const prices = groupedPrices.map(group => ({
            currency: group._id,
            entries: group.entries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))  // Sort entries by timestamp, newest first
        }));

        res.json({ data: prices });
    } catch (err) {
        console.error('Error fetching data:', err);
        res.status(500).json({ error: 'Failed to fetch data' });
    }
});


// Add these routes to your existing cryptoRoutes.js or equivalent file.

// Endpoint for Top 10 Cryptocurrencies
router.get('/top10', async (req, res) => {
    try {
        const Crypto = Database.getModel(); // Ensure you are getting the correct model.
        const topCurrencies = await Crypto.aggregate([
            { $sort: { price: -1 } },
            { $group: {
                _id: "$currency",
                maxPrice: { $first: "$price" }
            }},
            { $sort: { maxPrice: -1 } },
            { $limit: 10 }
        ]);

        // Convert the results to a list of currency names
        const topCurrencyNames = topCurrencies.map(currency => currency._id);

        // Fetch all entries for these top 10 currencies
        const allEntries = await Crypto.find({ currency: { $in: topCurrencyNames } })
            .sort({ currency: 1, timestamp: -1 });  // Sort by currency and then by timestamp

        res.json(allEntries);
    } catch (error) {
        console.error('Error fetching top 10 cryptos:', error);
        res.status(500).json({ error: 'Failed to fetch top 10 cryptos' });
    }
});

// Endpoint for Bottom 10 Cryptocurrencies
router.get('/bot10', async (req, res) => {
    try {
        const Crypto = Database.getModel(); // Ensure you are getting the correct model.
        
        // First, find the bottom 10 unique currencies by their lowest prices
        const bottomCurrencies = await Crypto.aggregate([
            { $sort: { price: 1 } },
            { $group: {
                _id: "$currency",
                minPrice: { $first: "$price" }
            }},
            { $sort: { minPrice: 1 } },
            { $limit: 10 }
        ]);

        // Convert the results to a list of currency names
        const bottomCurrencyNames = bottomCurrencies.map(currency => currency._id);

        // Fetch all entries for these bottom 10 currencies
        const allEntries = await Crypto.find({ currency: { $in: bottomCurrencyNames } })
            .sort({ currency: 1, timestamp: -1 });  // Sort by currency and then by timestamp

        res.json(allEntries);
    } catch (error) {
        console.error('Error fetching bottom 10 cryptos:', error);
        res.status(500).json({ error: 'Failed to fetch bottom 10 cryptos' });
    }
});

// ALL crypto index page endpoint:

router.get('/cryptos/:currency', async (req, res) => {
    const { currency } = req.params;
    try {
        const data = await Crypto.find({ currency }).sort({ timestamp: -1 }); // Fetch all entries for the currency sorted by timestamp
        res.json({ data });
    } catch (error) {
        console.error(`Error fetching data for currency ${currency}:`, error);
        res.status(500).json({ error: `Failed to fetch data for currency ${currency}` });
    }
});

module.exports = router;
