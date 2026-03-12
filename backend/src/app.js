const express = require('express');
const cors = require('cors');
const emailRoutes = require('./routes/emailRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/email', emailRoutes);

app.use(errorHandler);

module.exports = app;

