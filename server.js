const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');

const app = express();
const port = 3000;
const local_add = "Local_IP_Of_Server"
const cryptoRoutes = require('./routes/cryptoRoutes'); 
const serverHealthRoutes = require('./routes/serverHealth'); 
app.use(bodyParser.json());

app.use(cors());
app.use(express.static('dist'));
app.use('/api', cryptoRoutes);
app.use('/api', serverHealthRoutes);

app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
});


app.listen(port, local_add, () => {
  console.log(`Server running at http://${local_add}:${port}`);
  //console.log(`data is ${Crypto}`)
});
