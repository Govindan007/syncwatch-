import cors from 'cors';
import express from 'express';

import { env } from './config/env.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: env.clientOrigin,
      credentials: true,
    }),
  );
  app.use(express.json());

  app.use('/api', notFoundHandler);

  return app;
}
