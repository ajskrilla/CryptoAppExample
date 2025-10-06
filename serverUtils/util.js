// Database.js
const mongoose = require('mongoose');
const cryptoPriceSchema = new mongoose.Schema({
  currency: String,
  price: Number,
  timestamp: String,
});

cryptoPriceSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret._id;
    delete ret.__v;
  }
});

const Crypto = mongoose.model('Crypto', cryptoPriceSchema, 'crypto_prices');

class Database {
  constructor() {
    this._connect();
  }

  _connect() {
    mongoose.connect('mongodb://127.0.0.1/crypto_db', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => {
      console.log('Database connection successful');
      this._handleEvents();
    })
    .catch(err => {
      console.error('Database connection error:', err);
    });
  }

  _handleEvents() {
    mongoose.connection.on('connected', () => {
      console.log('Mongoose connected to MongoDB');
    });

    mongoose.connection.on('error', err => {
      console.error('Mongoose connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('Mongoose disconnected from MongoDB');
    });
  }

  testConnection() {
    return mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected';
  }

  getModel() {
    return Crypto; // Expose the Crypto model
  }
}

module.exports = new Database();
