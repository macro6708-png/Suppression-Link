# Building SuppressionLink ITM — Security Specification

## 1. Data Invariants
1. Every document in `properties`, `inspections`, and `deficiencies` must belong to an authenticated, email-verified user (`ownerId == request.auth.uid`), and `users/{userId}` must strictly match `request.auth.uid == userId`.
2. Every document ID path parameter must match `^[a-zA-Z0-9_\-]+$` with length `<= 128` to prevent ID poisoning.
3. No client-supplied timestamps are trusted: `createdAt == request.time` on creation, `updatedAt == request.time` on creation and update, and `createdAt` is immutable on update.
4. Terminal state locking: once an `InspectionReport` reaches `status == 'completed'`, it cannot be mutated via updates. Once a `Deficiency` reaches `status == 'resolved'`, it cannot be mutated via updates.
5. Relational integrity: an `InspectionReport` referencing a non-empty `propertyId` must reference an existing property owned by `request.auth.uid`; a `Deficiency` must reference an `inspectionId` owned by `request.auth.uid` (verified via `getAfter()` to allow atomic batches).
6. List queries are never delegated solely to the client: `allow list` explicitly evaluates `resource.data.ownerId == request.auth.uid` (and `list` is completely denied on `users`).

## 2. Adversarial Payloads ("Dirty Dozen")
1. **Identity Spoofing on Property Create**: `{ "ownerId": "other_user_uid", ... }` -> `PERMISSION_DENIED` (`ownerId != request.auth.uid`).
2. **Ghost / Shadow Field on Inspection Create**: `{ ..., "isAdminApproved": true }` -> `PERMISSION_DENIED` (`keys().hasOnly(...)` rejects shadow fields).
3. **Unverified Email Write**: Signed-in user with `email_verified: false` attempting create/update -> `PERMISSION_DENIED`.
4. **Client Timestamp Forgery**: `{ ..., "createdAt": "2020-01-01T00:00:00Z" }` -> `PERMISSION_DENIED` (`createdAt != request.time`).
5. **Terminal Lock Bypass on Completed Report**: Updating `comments` on an inspection with `status: "completed"` -> `PERMISSION_DENIED`.
6. **Terminal Lock Bypass on Resolved Deficiency**: Reopening a `resolved` deficiency -> `PERMISSION_DENIED`.
7. **Orphaned Deficiency Create**: Creating a deficiency pointing to another user's `inspectionId` -> `PERMISSION_DENIED` (`getAfter(...)` owner mismatch).
8. **Cross-Owner Inspection Property Link**: Creating an inspection referencing another user's `propertyId` -> `PERMISSION_DENIED`.
9. **Resource Exhaustion / 1MB String Poisoning**: Submitting a `propertyName` > 160 chars or `comments` > 4000 chars or `signatureData` > 50000 chars -> `PERMISSION_DENIED`.
10. **ID Poisoning**: Creating `/properties/bad$id..with.chars` -> `PERMISSION_DENIED` (`isValidId` regex fails).
11. **PII / Profile Enumeration**: `list` query on `/users` or `get` on `/users/other_uid` -> `PERMISSION_DENIED`.
12. **Unscoped List Query**: `getDocs(collection(db, 'inspections'))` without `where('ownerId', '==', uid)` -> `PERMISSION_DENIED`.
