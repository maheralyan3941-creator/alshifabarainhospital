# Security Specification — `doctorMedia`

## 1. Data Invariants
- Collection `/doctorMedia/{mediaId}` stores public clinic doctor channel links and video links managed through the passwordless hidden `/admin` panel requested by the user.
- Document IDs must match `^[a-zA-Z0-9_-]+$` and be <= 128 characters.
- No PII (`email`, `phone`, `address`) is stored in `/doctorMedia`.
- Every document must contain **only** the exact keys defined in `firebase-blueprint.json`: `doctorId`, `mediaType`, `platform`, `title`, `url`, `description`, `published`, `createdAt`, `updatedAt`.
- `doctorId` must be one of the 4 verified clinic doctors.
- `mediaType` must be `'channel'` or `'video'`.
- `platform` must be `'youtube'`, `'tiktok'`, `'facebook'`, `'instagram'`, or `'other'`.
- `url` must start with `http://` or `https://` (blocks `javascript:` / `data:` XSS URLs) and be 8–500 characters.
- `title` must be 2–120 characters; `description` must be <= 400 characters.
- `createdAt` must equal `request.time` on creation and remain immutable on update.
- `updatedAt` must equal `request.time` on creation and update.
- All other Firestore paths are denied by default (`match /{document=**} { allow read, write: if false; }`).

## 2. Known Tradeoff (Explicitly Requested by User)
- The user explicitly asked for a hidden `/admin` panel with **no password** (`bina passwrd ky`) so doctors can immediately add/update channel and video links by opening `/admin`.
- Because client-side writes are unauthenticated by user requirement, strict schema validation, URL protocol checks, enum restrictions, field allowlists, and server-timestamp enforcement are applied on every write.
- Users should be aware that anyone who discovers the `/admin` URL or database endpoint could modify `/doctorMedia`, and enabling Google Sign-In admin protection is recommended before broad public launch.

## 3. Dirty Dozen Malicious Payloads (All Must Be Rejected)
1. **Shadow/ghost field on create**: `{ ..., isAdmin: true }`
2. **Invalid URL scheme (XSS)**: `{ ..., url: "javascript:alert(1)" }`
3. **Unknown doctorId**: `{ ..., doctorId: "fake-doctor" }`
4. **Invalid mediaType**: `{ ..., mediaType: "executable" }`
5. **Invalid platform**: `{ ..., platform: "unknown-site" }`
6. **Oversized title (>120 chars)**: `{ ..., title: "A".repeat(200) }`
7. **Oversized description (>400 chars)**: `{ ..., description: "D".repeat(500) }`
8. **Oversized URL (>500 chars)**: `{ ..., url: "https://example.com/" + "x".repeat(600) }`
9. **Spoofed createdAt timestamp**: `{ ..., createdAt: Timestamp.fromMillis(0) }`
10. **Mutating createdAt on update**: `update({ createdAt: serverTimestamp() })`
11. **Non-boolean published field**: `{ ..., published: "yes" }`
12. **Poisoned document ID**: doc path `/doctorMedia/${"a".repeat(200)}` or `/doctorMedia/bad$id`
