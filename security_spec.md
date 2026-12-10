# EDUVERSE Security Specification

## 1. Data Invariants
1. `/users/{userId}`:
   - `uid == userId == request.auth.uid` on `create`, `role == 'student'`, `createdAt == request.time`.
   - Users read (`get`) and update only their own non-role fields (`name`, `phone`, `institution`, `targetTrack`, `targetYear`, `hidePublicRank`).
   - Only `'admin'` can update another user's `role`. Admins and teachers can read/list `/users` to locate students for enrollment management; students cannot read or list other users.
2. `/courses/{courseId}`:
   - Required fields: `title`, `category`, `price`, `description`, `isPublished`.
   - Published courses (`isPublished == true`) are readable by everyone; unpublished drafts and all writes (`create`, `update`, `delete`) require `'admin'` or `'teacher'`.
3. `/lessons/{lessonId}`:
   - Required fields: `courseId`, `title`, `videoUrl`, `order`.
   - Readable (`get`, `list`) ONLY if the signed-in user has an enrollment doc `/enrollments/{uid}_{courseId}`, OR the user is `'admin'` or `'teacher'`.
   - Writable (`create`, `update`, `delete`) ONLY by `'admin'` or `'teacher'`, and `courseId` must reference an existing `/courses/{courseId}`.
4. `/enrollments/{enrollmentId}`:
   - `enrollmentId == uid + '_' + courseId`.
   - Required fields: `uid`, `courseId`, `enrolledAt` (`== request.time` on `create`).
   - Readable (`get`, `list`) ONLY by the enrollment owner (`uid == request.auth.uid`) OR `'admin'`/`'teacher'`.
   - Writable (`create`, `delete`) ONLY by `'admin'` or `'teacher'`. Updates are disabled.

## 2. Adversarial Payloads ("Dirty Dozen")
All 12 payloads MUST evaluate to `PERMISSION_DENIED`:
1. **Unauthenticated user read**: `GET /users/uid_1` with `auth = null`.
2. **Student cross-user read**: `GET /users/uid_2` as signed-in student `uid_1`.
3. **Student list users**: `LIST /users` as signed-in student `uid_1`.
4. **Privilege escalation on signup**: `CREATE /users/uid_1` with `role: "admin"` or `"teacher"`.
5. **Self role promotion**: `UPDATE /users/uid_1` as `uid_1` changing `role` to `"admin"`.
6. **Student reading lessons without enrollment**: `GET /lessons/les_1` or `LIST /lessons` as `uid_1` without `/enrollments/uid_1_course_1`.
7. **Unauthenticated reading lessons**: `GET /lessons/les_1` with `auth = null`.
8. **Student self-enrolling**: `CREATE /enrollments/uid_1_course_1` as `uid_1` (`role: "student"`).
9. **Student reading another student's enrollment**: `GET /enrollments/uid_2_course_1` as `uid_1`.
10. **Student creating or editing a course**: `CREATE /courses/c1` or `UPDATE /courses/c1` as `uid_1` (`role: "student"`).
11. **Malformed enrollment ID**: `CREATE /enrollments/bad_id` where `enrollmentId != uid + '_' + courseId`.
12. **Teacher promoting a user to admin**: `UPDATE /users/uid_1` changing `role` as `role: "teacher"`.
