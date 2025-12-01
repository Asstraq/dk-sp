const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDb = require('./config/db');
const app = express();

// Configuration
dotenv.config();

// DB Connection
connectDb();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

// Routes
app.use('/api/v1/test', require('./routes/routes'));
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/user', require('./routes/userRoute'));
app.use('/api/v1/restaurant', require('./routes/restaurantRoutes'));
app.use('/api/v1/menus', require('./routes/menuRoutes'));

// Middleware erreur 404
app.use((req, res) => res.status(404).json({ message: 'Not Found' }));

module.exports = app;
