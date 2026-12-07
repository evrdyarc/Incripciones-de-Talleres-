const express = require('express');
const cors = require('cors');
const tallerRoutes = require('./routes/taller.routes');
const connectDB = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

// Middleware to ensure DB connection in serverless / all requests
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

// Routes
app.use('/api/talleres', tallerRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const errorCode = err.code || 'INTERNAL_SERVER_ERROR';
  const message = err.message || 'Error interno del servidor';

  return res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message: message
    }
  });
});

module.exports = app;

