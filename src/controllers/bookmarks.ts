import type { Context } from 'hono';
import { bookmarkStorage } from '../storage/in-memory';
import { type ErrorResponse, type PaginatedResponse } from '../types';
import { createBookmarkSchema, updateBookmarkSchema } from '../models/bookmarks';
import { validate } from '../middleware/validation';

export const getBookmarks = (c: Context) => {
  const { tag, query, page = '1', limit = '20' } = c.req.query();
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 20;

  if (pageNum < 1 || limitNum < 1 || limitNum > 100) {
    const errorResponse: ErrorResponse = {
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Параметры page и limit должны быть положительными числами, limit не более 100',
      },
    };
    c.status(400);
    return c.json(errorResponse);
  }

  const { items, total } = bookmarkStorage.getAll({ tag, query }, pageNum, limitNum);
  const response: PaginatedResponse<typeof items[0]> = {
    items,
    total,
    page: pageNum,
    limit: limitNum,
  };

  return c.json(response);
};

export const createBookmark = [
  validate(createBookmarkSchema),
  async (c: Context) => {
    const data = await c.req.json();
    const newBookmark = bookmarkStorage.create(data);
    c.status(201);
    return c.json(newBookmark);
  }
];

export const getBookmark = (c: Context) => {
  const id = c.req.param('id');
  const bookmark = bookmarkStorage.getById(id);

  if (!bookmark) {
    const errorResponse: ErrorResponse = {
      error: {
        code: 'NOT_FOUND',
        message: 'Закладка не найдена',
      },
    };
    c.status(404);
    return c.json(errorResponse);
  }

  return c.json(bookmark);
};

export const updateBookmark = [
  validate(updateBookmarkSchema),
  async (c: Context) => {
    const id = c.req.param('id');
    const data = await c.req.json();
    const updatedBookmark = bookmarkStorage.update(id, data);

    if (!updatedBookmark) {
      const errorResponse: ErrorResponse = {
        error: {
          code: 'NOT_FOUND',
          message: 'Закладка не найдена',
        },
      };
      c.status(404);
      return c.json(errorResponse);
    }

    return c.json(updatedBookmark);
  }
];

export const deleteBookmark = (c: Context) => {
  const id = c.req.param('id');
  const deleted = bookmarkStorage.delete(id);

  if (!deleted) {
    const errorResponse: ErrorResponse = {
      error: {
        code: 'NOT_FOUND',
        message: 'Закладка не найдена',
      },
    };
    c.status(404);
    return c.json(errorResponse);
  }

  return c.body(null, 204);
};
