# Socket Events

## Room Events

### room:join

Client joins room.

Payload:
{
roomId,
userId,
username
}

---

### room:leave

Client leaves room.

Payload:
{
roomId,
userId
}

---

### room:user_joined

Broadcast when user joins.

Payload:
{
userId,
username
}

---

### room:user_left

Broadcast when user leaves.

Payload:
{
userId
}

---

# Playback Events

### playback:play

Payload:
{
roomId,
timestamp
}

---

### playback:pause

Payload:
{
roomId,
timestamp
}

---

### playback:seek

Payload:
{
roomId,
timestamp
}

---

### playback:update

Shared playback state.

Payload:
{
roomId,
videoUrl,
timestamp,
isPlaying
}

---

# Chat Events (Future)

### chat:message

### chat:typing

---

# WebRTC Events (Future)

### webrtc:offer

### webrtc:answer

### webrtc:ice_candidate
