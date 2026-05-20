export enum UserConnectionStatus {
  Online = 'online',
  Offline = 'offline',
}

export interface User {
  id: string;
  username: string;
  connectionStatus: UserConnectionStatus;
}

export interface RoomUser {
  userId: string;
  username: string;
}
