# Security Specification & Threat Model

## 1. Data Invariants
- **User Ownership Invariant**: A user document (`/users/{userId}`) can only be read or written by the authenticated owner (`request.auth.uid == userId`).
- **Subcollection Invariant**: Subcollections (`/users/{userId}/tickets/{ticketId}`, `/users/{userId}/progress/{courseId}`, `/users/{userId}/orders/{orderId}`) are strictly bound to the parent user's identity (`request.auth.uid == userId`). Unauthenticated access or cross-user access is denied.
- **Global Invariant**: Any path not explicitly matched falls under the Global Safety Net default-deny rule (`match /{document=**} { allow read, write: if false; }`).
- **Public Test Probe**: `/test/{docId}` allows public reads and writes strictly for connectivity heartbeat testing without exposing any user data.

## 2. The "Dirty Dozen" Threat Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Profile Read**: Anonymous/unauthenticated `GET /users/victim-uid-123` -> `PERMISSION_DENIED`.
2. **Unauthenticated Profile Write**: Anonymous `SET /users/victim-uid-123` with arbitrary profile payload -> `PERMISSION_DENIED`.
3. **Cross-User Profile Hijack**: User A (`auth.uid == "userA"`) attempting `UPDATE /users/userB` to alter display name or role -> `PERMISSION_DENIED`.
4. **Cross-User Ticket Injection**: User A attempting `SET /users/userB/tickets/ticket-fake` to inject fraudulent passes -> `PERMISSION_DENIED`.
5. **Cross-User Ticket Deletion**: User A attempting `DELETE /users/userB/tickets/ticket-real` to delete victim's ticket -> `PERMISSION_DENIED`.
6. **Cross-User Progress Tampering**: User A attempting `UPDATE /users/userB/progress/course-zwl-1` to mark completions -> `PERMISSION_DENIED`.
7. **Cross-User Order Inspection**: User A attempting `GET /users/userB/orders/order-999` to read sensitive payment metadata -> `PERMISSION_DENIED`.
8. **Root-Level Collection Infiltration**: Authenticated user attempting `GET /admins/victim` or `WRITE /admins/hacker` -> `PERMISSION_DENIED` (Global Catch-all).
9. **Unmapped Path Probing**: `GET /system/config` or `WRITE /internal/secrets` -> `PERMISSION_DENIED`.
10. **Spoofed Auth Header Injection**: Client sending forged unverified claims attempting access to other user's tickets -> `PERMISSION_DENIED`.
11. **Order Modification Attack**: Attempting to alter closed/completed order transaction status of another account -> `PERMISSION_DENIED`.
12. **Subcollection Path Traversal**: Requesting `/users/userB/../userA` or invalid document ID injections -> `PERMISSION_DENIED`.

## 3. Test Verification
All 12 vector attempts evaluate strictly to `PERMISSION_DENIED` under `firestore.rules`.
