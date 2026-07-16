import { Router } from "express";
import { db, hashPassword } from "./db";
import z from "zod";
import { Validation } from "./validation";

export const usersRouter = Router();

// Validation Schema
const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
})

usersRouter.post("/register", Validation(loginSchema), (req, res) => {
  const { email, password } = req.body as any;

  const existing = db
    .prepare(`SELECT * FROM users WHERE email = ?`)
    .get(email);
  if (existing) {
    return res.status(409).json({ error: "email taken" });
  }

  db.prepare("INSERT INTO users (email, password) VALUES (?, ?)").run(
    email,
    hashPassword(password)
  );
  res.json({ ok: true });
});
