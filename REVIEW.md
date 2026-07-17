## Review
1. [x] Fix SQL Injection use better-sqlite3 parameters
2. [x] Body request validation
3. [x] Add expired to JWT token - 1 hour
4. [x] Change md5 hashPassword -  (opsi: sha256, bcrypt)
5. [x] Remove console.log have included credential/sensitive data line 24 @src/auth.ts
6. [x] Ignore sensitive file (.env)
7. [x] Remove n+1 query on notes list
8. [x] User signin Validation base on token (Middleware)
9. [x] Get notes list change to by signin user @src/notes.ts
10. [x] Add signin user to Get notes by id @src/notes.ts
11. [x] Add integration tests
12. [] Completed CRUD endpoints notes
13. [] Save refresh token (7 days) to Table `refresh_tokens`| id, token, user_id
14. [] Resturcture folder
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
15. [] Standardize format response api

List Endpoints:
- [POST] /auth/login
- [POST] /auth/refresh-token -> Future

- [GET] /notes/
- [POST] /notes/
- [GET] /notes/:id
- [PUT] /notes/:id -> Future
- [DELETE] /notes/:id -> Future

- [POST] /user/register

### Top three important:
1. Security - Implementing JWT expired token for authentication, SQL injection protection, role-based access control
2. Structured Logging - Use structured logging to log events (http, custom to spesific login and process) : pino, pino-http 
3. Centralize error monitoring - Easy monitoring for end-user : Prometheus

### Test Output
```
❯ pnpm test                                                       main

> notes-api@1.0.0 test /Users/otnansirk/CODING-TEST/solve-ed-test
> vitest run

The CJS build of Vite's Node API is deprecated. See https://vite.dev/guide/troubleshooting.html#vite-cjs-node-api-deprecated for more details.

 RUN  v1.6.1 /Users/otnansirk/CODING-TEST/solve-ed-test

 ✓ tests/integration/notes.test.ts (4)
   ✓ notes api (4)
     ✓ should return 401 without authorization header
     ✓ Get list notes
     ✓ should create a note valid payload
     ✓ should return 400 with short title

 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  08:35:38
   Duration  254ms (transform 32ms, setup 0ms, collect 109ms, tests 31ms, environment 0ms, prepare 35ms)
```

### Future Improvements
I will Completed features, restructure folder, add more tests, error handling and logging, centralized error monitoring, standardize API responses, Rate limiting.
and more base on feature needs
