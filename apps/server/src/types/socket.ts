import type {
  JoinRoomPayload,
  LeaveRoomPayload,
  PlaybackControlPayload,
  PlaybackState,
  RoomUser,
} from '@syncstream/shared';

export interface ClientToServerEvents {
  'room:join': (payload: JoinRoomPayload) => void;
  'room:leave': (payload: LeaveRoomPayload) => void;
  'playback:play': (payload: PlaybackControlPayload) => void;
  'playback:pause': (payload: PlaybackControlPayload) => void;
  'playback:seek': (payload: PlaybackControlPayload) => void;
  'playback:update': (payload: PlaybackState) => void;
}

export interface ServerToClientEvents {
  'room:user_joined': (payload: Pick<RoomUser, 'userId' | 'username'>) => void;
  'room:user_left': (payload: Pick<RoomUser, 'userId'>) => void;
  'playback:update': (payload: PlaybackState) => void;
}

export interface InterServerEvents {
  ping: () => void;
}

export interface SocketData {
  userId?: string;
  roomId?: string;
}
