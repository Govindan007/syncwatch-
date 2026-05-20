import cors from 'cors';
import express from 'express';

import { API_PREFIX } from './constants/api.js';
import { env } from './config/env.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { notFoundHandler } from './middlewares/notFoundHandler.js';
import { requestLogger } from './middlewares/requestLogger.js';
import { apiV1Router } from './routes/v1/index.js';

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: env.clientUrl,
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(requestLogger);

  app.use(API_PREFIX, apiV1Router);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
