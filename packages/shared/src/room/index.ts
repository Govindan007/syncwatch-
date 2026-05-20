import type { RoomUser } from '../user/index.js';

export enum VideoSourceType {
  YouTube = 'youtube',
  Mp4 = 'mp4',
  Hls = 'hls',
}

export enum RoomStatus {
  Waiting = 'waiting',
  Active = 'active',
  Closed = 'closed',
}

export interface PlaybackState {
  roomId: string;
  videoUrl: string;
  videoSourceType: VideoSourceType;
  timestamp: number;
  isPlaying: boolean;
  updatedAt: string;
}

export interface Room {
  roomId: string;
  hostId: string;
  users: RoomUser[];
  status: RoomStatus;
  playback: PlaybackState;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRoomRequest {
  password?: string;
}

export interface JoinRoomRequest {
  roomId: string;
  password?: string;
}

export interface CreateRoomData {
  roomId: string;
  hostId: string;
}

export interface JoinRoomData {
  roomData: Room;
}
