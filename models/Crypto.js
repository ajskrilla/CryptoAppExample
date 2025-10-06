const mongoose = require('mongoose');

// Define the schema for cryptocurrency prices
const cryptoPriceSchema = new mongoose.Schema({
    currency: String,
    price: Number,
    timestamp: String,
});

// Customize the JSON output
cryptoPriceSchema.set('toJSON', {
    transform: (doc, ret) => {
      delete ret._id;
      delete ret.__v;
    }
});

// Create and export the model
const Crypto = mongoose.model('Crypto', cryptoPriceSchema, 'crypto_prices');
module.exports = Crypto;
