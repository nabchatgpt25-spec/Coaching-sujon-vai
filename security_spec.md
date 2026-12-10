# EDUVERSE Security Specification (Phase 0)

## 1. Data Invariants
1. Every document in `/users/{userId}` must have `uid == userId` matching `request.auth.uid` on creation.
2. On signup (`create`), `role` MUST equal `'student'`. Self-assignment of `'teacher'` or `'admin'` is forbidden.
3. On `create`, `createdAt` MUST equal `request.time` (server timestamp).
4. A user may read (`get`) and update ONLY their own `/users/{userId}` document, and ONLY editable profile fields (`name`, `phone`, `institution`, `targetTrack`, `targetYear`, `hidePublicRank`).
5. Users CANNOT list `/users` unless they are an authenticated `'admin'` (`get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin'`).
6. Users CANNOT modify their own `role`, `uid`, `email`, or `createdAt` fields. Only an existing `'admin'` can modify the `role` field on a user document (`'student' | 'teacher' | 'admin'`).
7. Unauthenticated requests and unmatched paths are denied by default.

## 2. Adversarial Payloads ("Dirty Dozen")
All 12 payloads below MUST evaluate to `PERMISSION_DENIED`:
1. **Unauthenticated read**: `GET /users/uid_1` with `auth = null`.
2. **Cross-user PII read**: `GET /users/uid_2` as signed-in student `uid_1`.
3. **Collection scraping (list)**: `LIST /users` as signed-in student `uid_1` or teacher `uid_tch`.
4. **Privilege escalation on signup**: `CREATE /users/uid_1` with `{ uid: "uid_1", name: "X", email: "x@y.com", phone: "017", role: "admin", createdAt: request.time }`.
5. **Teacher self-signup**: `CREATE /users/uid_1` with `role: "teacher"`.
6. **Impersonated create**: `CREATE /users/uid_2` signed in as `uid_1`.
7. **Timestamp forgery**: `CREATE /users/uid_1` with client-supplied past timestamp instead of `serverTimestamp()`.
8. **Shadow ghost field injection**: `CREATE /users/uid_1` including extra unallowed field `isVerified: true`.
9. **Self role promotion on update**: `UPDATE /users/uid_1` as `uid_1` changing `role` from `"student"` to `"admin"`.
10. **Immutable field tampering**: `UPDATE /users/uid_1` as `uid_1` attempting to alter `uid`, `email`, or `createdAt`.
11. **Oversized string DoW payload**: `UPDATE /users/uid_1` with `name` of 5,000 characters (`> 120`).
12. **Document deletion**: `DELETE /users/uid_1` by student, teacher, or admin.
