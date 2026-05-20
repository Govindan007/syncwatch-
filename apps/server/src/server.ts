import { createServer } from 'node:http';

import { createApp } from './app.js';
import { env } from './config/env.js';
import { createSocketServer } from './socket/socketServer.js';

function startServer() {
  const app = createApp();
  const httpServer = createServer(app);

  createSocketServer(httpServer);

  httpServer.listen(env.port, () => {
    console.log(`SyncStream server listening on port ${env.port}`);
  });
}

startServer();
