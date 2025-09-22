import type { Context } from 'hono';
import { z, type ZodSchema } from 'zod';
import type { ErrorResponse } from '../types';

export const validate = (schema: ZodSchema) => {
  return async (c: Context, next: () => Promise<void>) => {
    try {
      const data = await c.req.json().catch((e) => (console.log(e)));
      schema.parse(data);
      await next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errorResponse: ErrorResponse = {
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Неверные данные',
            details: error,
          },
        };
        c.status(400);
        return c.json(errorResponse);
      }
      throw error;
    }
  };
};
