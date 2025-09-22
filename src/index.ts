import app from './app';

const port = parseInt(process.env.PORT || '3000');

export default {
  port,
  fetch: app.fetch,
};

console.log(`Server is running on port ${port}`);
