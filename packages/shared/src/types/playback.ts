export interface PlaybackState {
  roomId: string;
  videoUrl: string;
  timestamp: number;
  isPlaying: boolean;
}

export interface PlaybackControlPayload {
  roomId: string;
  timestamp: number;
}
