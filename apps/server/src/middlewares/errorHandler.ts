import type { ErrorRequestHandler } from 'express';

import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

export const errorHandler: ErrorRequestHandler = (error, _request, response, next) => {
  void next;

  const appError =
    error instanceof AppError ? error : new AppError('Internal server error', 500, false);

  response.status(appError.statusCode).json({
    success: false,
    message: appError.message,
    ...(env.nodeEnv === 'development' && {
      stack: error instanceof Error ? error.stack : undefined,
    }),
  });
};
