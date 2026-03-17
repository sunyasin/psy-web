import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './auth.middleware';

export interface ApiError extends Error {
  statusCode?: number;
}

export const errorMiddleware = (
  err: ApiError,
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  res.status(statusCode).json({
    error: message,
  });
};

export const notFoundMiddleware = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  res.status(404).json({ error: 'Not found' });
};
