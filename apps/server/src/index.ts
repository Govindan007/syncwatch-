import { createServer } from 'node:http';

import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';
import { createSocketServer } from './sockets/socketServer.js';

async function startServer() {
  await connectDatabase();

  const app = createApp();
  const httpServer = createServer(app);

  createSocketServer(httpServer);

  httpServer.listen(env.port, () => {
    console.log(`SyncStream server listening on port ${env.port}`);
  });
}

startServer().catch((error: unknown) => {
  console.error('Failed to start SyncStream server', error);
  process.exit(1);
});
