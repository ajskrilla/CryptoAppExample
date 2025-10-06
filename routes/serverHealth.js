const express = require('express');
const router = express.Router();
const Database = require('../serverUtils/util.js');
//server health endpoints
router.get('/test-db', (req, res) => {
  const status = Database.testConnection();
  res.send(`Database Connection Status: ${status}`);
});

module.exports = router;