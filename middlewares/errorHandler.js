// middlewares/errorHandler.js
// This middleware handles errors in the Express application.


const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode || 500; // Default to 500 if status code is not set
    res.status(statusCode);
    res.json({
        status: false,
        message: err.message || 'Internal Server Error',
        // stack: process.env.NODE_ENV === 'production' ? null : err.stack // Hide stack trace in production
    });
    next();
}

module.exports = {
    errorHandler
};