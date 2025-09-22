import type { Bookmark, CreateBookmarkInput, UpdateBookmarkInput } from '../types';

export class InMemoryStorage {
  private storage: Map<string, Bookmark>;

  constructor() {
    this.storage = new Map();
  }

  private generateId(): string {
    return crypto.randomUUID();
  }

  create(bookmark: CreateBookmarkInput): Bookmark {
    const id = this.generateId();
    const createdAt = new Date().toISOString();
    const updatedAt = createdAt;

    const newBookmark: Bookmark = {
      ...bookmark,
      id,
      createdAt,
      updatedAt,
      tags: bookmark.tags || []
    };

    this.storage.set(id, newBookmark);
    return newBookmark;
  }

  getById(id: string): Bookmark | undefined {
    return this.storage.get(id);
  }

  getAll(filters: { tag?: string; query?: string }, page: number, limit: number): { items: Bookmark[]; total: number } {
    let items = Array.from(this.storage.values());

    if (filters.tag) {
      items = items.filter(bookmark => bookmark.tags.includes(filters.tag!));
    }

    if (filters.query) {
      const query = filters.query.toLowerCase();
      items = items.filter(bookmark => bookmark.title.toLowerCase().includes(query));
    }

    const total = items.length;
    const startIndex = (page - 1) * limit;
    items = items.slice(startIndex, startIndex + limit);

    return { items, total };
  }

  update(id: string, updates: UpdateBookmarkInput): Bookmark | undefined {
    const existing = this.storage.get(id);
    if (!existing) return undefined;

    const updatedAt = new Date().toISOString();
    const updatedBookmark: Bookmark = {
      ...existing,
      ...updates,
      updatedAt,
      tags: updates.tags || existing.tags
    };

    this.storage.set(id, updatedBookmark);
    return updatedBookmark;
  }

  delete(id: string): boolean {
    return this.storage.delete(id);
  }
}

export const bookmarkStorage = new InMemoryStorage();
