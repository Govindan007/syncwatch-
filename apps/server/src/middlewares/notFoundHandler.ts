import type { Request, Response, NextFunction } from 'express';

import { AppError } from '../utils/AppError.js';

export function notFoundHandler(request: Request, _response: Response, next: NextFunction) {
  next(new AppError(`Route not found: ${request.method} ${request.originalUrl}`, 404));
}
