import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { context, createServer, getServerPort } from '@devvit/web/server';
import { api } from './routes/api';
import { menu } from './routes/menu';
import { scheduler } from './routes/scheduler';
import { triggers } from './routes/triggers';

const app = new Hono();

app.use(async (c, next) => {
  const start = Date.now();
  await next();
  console.log(
    `${c.req.method} ${c.req.path} ${c.res.status} ${Date.now() - start}ms user=${context.userId ? 'yes' : 'no'} day=${String(context.postData?.day ?? '-')}`
  );
});
const internal = new Hono();

internal.route('/menu', menu);
internal.route('/triggers', triggers);
internal.route('/scheduler', scheduler);

app.route('/api', api);
app.route('/internal', internal);

serve({
  fetch: app.fetch,
  createServer,
  port: getServerPort(),
});
