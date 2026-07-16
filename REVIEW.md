## Review
1. Fix SQL Injection use better-sqlite3 parameters
2. Body request validation
3. Add expired to JWT token - 1 hour
4. Change md5 hashPassword -  sha256(opsi)
5. Remove console.log have included credential/sensitive data line 24 @src/auth.ts
5. User signin Validation base on token (Middleware)
6. Get notes list change to by signin user @src/notes.ts
7. Add signin user to Get notes by id @src/notes.ts
8. Add integration tests
9. Completed CRUD endpoints notes
10. Save refresh token (7 days) to Table `refresh_tokens`| id, token, user_id
11. Resturcture folder
     src/
     ├── services/
     │   ├── auth.ts
     │   ├── notes.ts
     │   ├── user.ts  
     ├── routes/
     │   ├── auth.ts
     │   ├── notes.ts
     │   ├── user.ts
     ├── app.ts
     ├── core/
     │   ├── db.ts
     │   ├── config.ts

List Endpoints:
- /auth/login
- /auth/refresh-token -> 

- [GET] /notes/
- [POST] /notes/
- [GET] /notes/:id
- [PUT] /notes/:id ->
- [DELETE] /notes/:id ->

- [POST] /user/register
