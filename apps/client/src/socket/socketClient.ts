import { io, type Socket } from 'socket.io-client';
import type { ClientToServerEvents, ServerToClientEvents } from '@syncstream/shared';

import { clientEnv } from '../config/env';

let socket: Socket<ServerToClientEvents, ClientToServerEvents> | null = null;

export function getSocketClient(): Socket<ServerToClientEvents, ClientToServerEvents> {
  if (!socket) {
    socket = io(clientEnv.socketUrl, {
      autoConnect: false,
      withCredentials: true,
    });
  }

  return socket;
}
