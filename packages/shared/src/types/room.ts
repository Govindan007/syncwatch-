export interface RoomUser {
  userId: string;
  username: string;
}

export interface JoinRoomPayload extends RoomUser {
  roomId: string;
}

export interface LeaveRoomPayload {
  roomId: string;
  userId: string;
}
