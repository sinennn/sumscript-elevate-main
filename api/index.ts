import { createRequestHandler } from '@tanstack/start/vercel';
import { createServer } from '../src/server';

export default createRequestHandler({
  build: createServer,
});
