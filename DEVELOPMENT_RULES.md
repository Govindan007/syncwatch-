# Development Rules

## General Rules

- Never rewrite unrelated files
- Never duplicate socket logic
- Never change architecture without approval
- Never introduce new state management libraries
- Never mix JavaScript and TypeScript

---

# Frontend Rules

- Keep components under 250 lines
- Separate UI from logic
- Use reusable hooks
- Centralize socket access
- Use Zustand slices

---

# Backend Rules

- Controllers should stay thin
- Services contain business logic
- Socket handlers isolated
- Validate all inputs
- Use centralized error handling

---

# Socket Rules

- All socket events documented
- Prevent event loops
- Prevent duplicate listeners
- Cleanup listeners properly
- Use typed socket payloads

---

# Synchronization Rules

- Host is source of truth
- Clients never override host state
- Drift correction handled separately
- Avoid excessive sync emissions
