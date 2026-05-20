import { io, type Socket } from 'socket.io-client';

import { clientEnv } from '../config/env';
import type { ClientToServerEvents, ServerToClientEvents } from '../types/socket';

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
