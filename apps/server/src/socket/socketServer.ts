import type { Server as HttpServer } from 'node:http';

import { Server } from 'socket.io';
import type {
  ClientToServerEvents,
  InterServerEvents,
  ServerToClientEvents,
  SocketData,
} from '@syncstream/shared';

import { env } from '../config/env.js';

export type SyncStreamSocketServer = Server<
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData
>;

export function createSocketServer(httpServer: HttpServer): SyncStreamSocketServer {
  const io: SyncStreamSocketServer = new Server(httpServer, {
    cors: {
      origin: env.clientUrl,
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    socket.on('disconnect', () => {
      // Feature socket handlers will own room cleanup once room lifecycle logic is introduced.
    });
  });

  return io;
}
