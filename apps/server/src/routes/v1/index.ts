import { Router } from 'express';

import { healthRouter } from './healthRoutes.js';

export const apiV1Router = Router();

apiV1Router.use(healthRouter);
