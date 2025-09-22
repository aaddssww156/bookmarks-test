import type { Context } from 'hono';
import type { ErrorResponse } from '../types';

export const errorHandler = async (c: Context, next: () => Promise<void>) => {
  try {
    await next();
  } catch (error) {
    console.error('Unhandled error:', error);

    const errorResponse: ErrorResponse = {
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Внутренняя ошибка сервера',
      },
    };

    c.status(500);
    return c.json(errorResponse);
  }
};

export const notFoundHandler = (c: Context) => {
  const errorResponse: ErrorResponse = {
    error: {
      code: 'NOT_FOUND',
      message: 'Маршрут не найден',
    },
  };

  c.status(404);
  return c.json(errorResponse);
};
