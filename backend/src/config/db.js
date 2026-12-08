const mongoose = require('mongoose');

let cachedPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const isProduction = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const mongoUri = process.env.MONGODB_URI || (!isProduction ? 'mongodb://localhost:27017/talleres_db' : null);

  if (!mongoUri) {
    const error = new Error('La variable de entorno MONGODB_URI no está configurada');
    error.statusCode = 500;
    error.code = 'DB_CONFIG_ERROR';
    throw error;
  }

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(mongoUri, {
        serverSelectionTimeoutMS: 5000
      })
      .then((conn) => {
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return conn;
      })
      .catch((error) => {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        throw error;
      })
      .finally(() => {
        cachedPromise = null;
      });
  }

  return cachedPromise;
};

module.exports = connectDB;

