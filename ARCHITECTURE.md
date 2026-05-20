# SyncStream Architecture

## Project Type

Real-time synchronized watch-party platform.

---

# Monorepo Structure

/apps
/client
/server

/packages
/shared

---

# Frontend Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Zustand
- Socket.IO Client

---

# Backend Stack

- Node.js
- Express
- TypeScript
- Socket.IO
- MongoDB
- Mongoose

---

# Realtime Architecture

Socket.IO is responsible for:

- room joining
- room leaving
- playback synchronization
- live user updates
- chat events
- future WebRTC signaling

---

# Synchronization Model

Host-controlled synchronization.

Only host can:

- play
- pause
- seek
- change video

Clients receive synchronized updates.

---

# Supported Video Types

Initial support:

- YouTube
- MP4
- HLS (.m3u8)

No DRM-protected services.

---

# Folder Structure Rules

Frontend:

- UI separated from business logic
- reusable hooks
- reusable services
- centralized socket management

Backend:

- controllers handle requests
- services contain business logic
- socket events isolated
- validation separated

---

# Scalability Goals

Future support:

- Redis socket adapter
- horizontal scaling
- Docker deployment
- Nginx reverse proxy
- WebRTC voice chat

---

# Coding Standards

- TypeScript only
- No large components
- No duplicated socket logic
- Environment variables for configs
- Modular architecture
