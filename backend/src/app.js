const express = require('express');
const cors = require('cors');

const enquiryRoutes = require('./routes/enquiryRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.set('trust proxy', 1);
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/enquiries', enquiryRoutes);

app.use(errorHandler);

module.exports = app;
