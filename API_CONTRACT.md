# API Contract

Base URL:
/api

---

# Rooms

## POST /rooms/create

Create room.

Request:
{
password?: string
}

Response:
{
roomId,
hostId
}

---

## POST /rooms/join

Join room.

Request:
{
roomId,
password?
}

Response:
{
success,
roomData
}

---

## GET /rooms/:roomId

Get room details.

Response:
{
roomId,
hostId,
users,
currentVideoUrl,
currentTimestamp,
isPlaying
}

---

# Future APIs

## Authentication

POST /auth/register

POST /auth/login

---

# Chat

GET /chat/:roomId

POST /chat/message

---

# User

GET /users/me
