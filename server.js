const express = require('express');
require('dotenv').config();
const connectDB = require('./config/dbConnection')// Import the database connection
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();
const port = process.env.PORT || 5000;

connectDB();


// Inbuild middleware
app.use(express.static('public'));
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// All defined routes

// contact routes
app.use('/api/v1/contact', require('./routes/contactRoutes'));

// Authentication Routes
app.use('/api/v1/auth', require('./routes/authRoutes'));

// 404 error handling middleware
// This should be the last middleware to catch all undefined routes
app.use((req, res, next) => {
    const err = new Error('404 Not Found');
    res.statusCode = 404;
    next(err);
});

// Error handling middleware
app.use(errorHandler);
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})