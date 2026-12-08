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

// 404 Handler for unknown API routes
app.use('/api', (req, res) => {
  return res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: 'Ruta no encontrada'
    }
  });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_ID',
        message: 'El identificador proporcionado no es válido'
      }
    });
  }

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors || {}).map((e) => e.message).join('. ');
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: messages || err.message
      }
    });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: 'El cuerpo de la petición no es un JSON válido'
      }
    });
  }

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

