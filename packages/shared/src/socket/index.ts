import type { PlaybackState } from '../room/index.js';
import type { RoomUser } from '../user/index.js';

export enum SocketEvent {
  RoomJoin = 'room:join',
  RoomLeave = 'room:leave',
  RoomUserJoined = 'room:user_joined',
  RoomUserLeft = 'room:user_left',
  PlaybackPlay = 'playback:play',
  PlaybackPause = 'playback:pause',
  PlaybackSeek = 'playback:seek',
  PlaybackUpdate = 'playback:update',
  ChatMessage = 'chat:message',
  ChatTyping = 'chat:typing',
  WebRtcOffer = 'webrtc:offer',
  WebRtcAnswer = 'webrtc:answer',
  WebRtcIceCandidate = 'webrtc:ice_candidate',
}

export interface JoinRoomPayload extends RoomUser {
  roomId: string;
}

export interface LeaveRoomPayload {
  roomId: string;
  userId: string;
}

export interface PlaybackControlPayload {
  roomId: string;
  timestamp: number;
}

export type RoomUserJoinedPayload = Pick<RoomUser, 'userId' | 'username'>;

export type RoomUserLeftPayload = Pick<RoomUser, 'userId'>;

export interface ClientToServerEvents {
  [SocketEvent.RoomJoin]: (payload: JoinRoomPayload) => void;
  [SocketEvent.RoomLeave]: (payload: LeaveRoomPayload) => void;
  [SocketEvent.PlaybackPlay]: (payload: PlaybackControlPayload) => void;
  [SocketEvent.PlaybackPause]: (payload: PlaybackControlPayload) => void;
  [SocketEvent.PlaybackSeek]: (payload: PlaybackControlPayload) => void;
  [SocketEvent.PlaybackUpdate]: (payload: PlaybackState) => void;
}

export interface ServerToClientEvents {
  [SocketEvent.RoomUserJoined]: (payload: RoomUserJoinedPayload) => void;
  [SocketEvent.RoomUserLeft]: (payload: RoomUserLeftPayload) => void;
  [SocketEvent.PlaybackUpdate]: (payload: PlaybackState) => void;
}

export interface InterServerEvents {
  ping: () => void;
}

export interface SocketData {
  userId?: string;
  roomId?: string;
}
