import { Router } from "express";
import jwt from "jsonwebtoken";
import { db, hashPassword } from "./db";
import { config } from "./config";
import z from "zod";
import { Validation } from "./validation";

export const authRouter = Router();

// Validation Schema
const loginSchema = z.object({
  email: z.email()
})

authRouter.post("/login", Validation(loginSchema), (req, res) => {
  const { email, password } = req.body as any;

  const row = db
    .prepare(
      `SELECT * FROM users WHERE email = ? AND password = ?`
    )
    .get(email, hashPassword(password)) as any;

  if (!row) {
    return res.status(401).json({ error: "invalid credentials" });
  }

  const token = jwt.sign({ userId: row.id, email: row.email }, config.jwtSecret, { expiresIn: "1h" });
  // console.log("issued token for", email, token);
  res.json({ token });
});

export function authMiddleware(req: any, res: any, next: any) {
  const header = req.headers.authorization || "";
  const token = header.replace("Bearer ", "");
  try {
    const payload = jwt.verify(token, config.jwtSecret);
    req.user = payload;
    next();
  } catch (e) {
    res.status(401).json({ error: "unauthorized" });
  }
}
