import { z } from 'zod';

export const createBookmarkSchema = z.object({
  title: z.string().min(1).max(120),
  url: z.url(),
  tags: z.array(z.string().min(1).max(24)).max(10).optional(),
});

export const updateBookmarkSchema = createBookmarkSchema.partial();

export type CreateBookmarkSchema = z.infer<typeof createBookmarkSchema>;
export type UpdateBookmarkSchema = z.infer<typeof updateBookmarkSchema>;
