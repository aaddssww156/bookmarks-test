// import { Context } from "hono";
//
// export const corsMiddleware = async (c: Context, next: () => Promise<void>) => {
//   c.res.headers.set('Access-Control-Allow-Origin', '*');
//   c.res.headers.set('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
//   c.res.headers.set('Access-Control-Allow-Headers', 'Content-Type');
//
//   if (c.req.method === 'OPTIONS') {
//     return new Response(null, { status: 204 });
//   }
//
//   await next();
// };
