import compression from 'compression';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import config from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import requestContext from './middleware/requestContext.js';
import healthRoutes from './routes/health.routes.js';
import ApiError from './utils/ApiError.js';

export const createApp = () => {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', config.server.trustProxy);

  app.use(requestContext);
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(cors({
    credentials: true,
    origin(origin, callback) {
      if (!origin || config.cors.allowedOrigins.includes(origin.replace(/\/$/, ''))) return callback(null, true);
      return callback(new ApiError(403, 'Origin is not allowed by CRM CORS policy'));
    },
  }));
  app.use(rateLimit({
    windowMs: config.rateLimit.windowMs,
    limit: config.rateLimit.max,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
  }));
  app.use(compression());
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser(config.cookie.secret));
  app.use(mongoSanitize());

  app.get('/', (_req, res) => res.json({
    success: true,
    data: { service: 'MetlifeDM CRM API', version: '1.0.0', api: config.server.apiPrefix },
  }));
  app.use(`${config.server.apiPrefix}/health`, healthRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};

export default createApp;
