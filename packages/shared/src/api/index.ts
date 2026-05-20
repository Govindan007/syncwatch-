import type { CreateRoomData, JoinRoomData, Room } from '../room/index.js';

export interface ApiSuccessResponse<TData> {
  success: true;
  message?: string;
  data: TData;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

export type ApiResponse<TData> = ApiSuccessResponse<TData> | ApiErrorResponse;

export interface HealthResponse {
  success: true;
  message: 'Server running';
}

export type CreateRoomResponse = ApiSuccessResponse<CreateRoomData>;

export type JoinRoomResponse = ApiSuccessResponse<JoinRoomData>;

export type GetRoomResponse = ApiSuccessResponse<Room>;
