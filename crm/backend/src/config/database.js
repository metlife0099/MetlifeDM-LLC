import mongoose from 'mongoose';
import config from './env.js';

mongoose.set('strictQuery', true);
mongoose.set('sanitizeFilter', true);

let connectionPromise;

export const connectDatabase = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (connectionPromise) return connectionPromise;

  connectionPromise = mongoose.connect(config.database.uri, {
    dbName: config.database.name,
    autoIndex: !config.isProduction,
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    maxPoolSize: 20,
    minPoolSize: config.isProduction ? 2 : 0,
  }).then((mongooseInstance) => mongooseInstance.connection)
    .finally(() => { connectionPromise = undefined; });

  return connectionPromise;
};

export const disconnectDatabase = async () => {
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
};

export const databaseHealth = () => ({
  state: mongoose.connection.readyState,
  status: ['disconnected', 'connected', 'connecting', 'disconnecting'][mongoose.connection.readyState] || 'unknown',
  database: mongoose.connection.name || config.database.name,
});

export default connectDatabase;
