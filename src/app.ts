import { Hono } from 'hono';
import { cors } from 'hono/cors';
// import { corsMiddleware } from './middleware/cors';
// import { loggingMiddleware } from './middleware/logging';
import { errorHandler, notFoundHandler } from './middleware/error';
import { healthCheck } from './controllers/health';
import {
  getBookmarks,
  createBookmark,
  getBookmark,
  updateBookmark,
  deleteBookmark
} from './controllers/bookmarks';

const app = new Hono();

// Middleware для CORS 
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PATCH', 'DELETE'],
}));


app.use('*', errorHandler);
// app.use('*', corsMiddleware);
// app.use('*', loggingMiddleware);

app.get('/health', healthCheck);
app.get('/bookmarks', getBookmarks);
app.post('/bookmarks', ...createBookmark);
app.get('/bookmarks/:id', getBookmark);
app.patch('/bookmarks/:id', ...updateBookmark);
app.delete('/bookmarks/:id', deleteBookmark);

app.notFound(notFoundHandler);

export default app;
