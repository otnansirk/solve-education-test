import { Router } from "express";
import { db } from "./db";
import { authMiddleware } from "./auth";
import z from "zod";
import { Validation } from "./validation";

export const notesRouter = Router();

// Validation
const notesSchema = z.object({
  title: z.string().min(10),
  body: z.string().min(100),
})


notesRouter.get("/", authMiddleware, (req: any, res) => {
  const userID = req.user.userId;
  const result = db.prepare(`
    SELECT notes.id, notes.title, notes.body, users.id AS user_id, users.email AS author FROM notes
    JOIN users ON notes.user_id = users.id
    WHERE notes.user_id = ?
  `)
    .all(userID) as any[];

  res.json(result);
});

notesRouter.get("/:id", authMiddleware, (req: any, res) => {
  const userID = req.user.userId;
  const note = db
    .prepare(`SELECT * FROM notes WHERE id = ? AND user_id=?`)
    .get(req.params.id, userID);

  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json(note);
});

notesRouter.post("/", authMiddleware, Validation(notesSchema), (req: any, res) => {
  const { title, body } = req.body as any;
  const info = db
    .prepare("INSERT INTO notes (user_id, title, body) VALUES (?, ?, ?)")
    .run(req.user.userId, title, body);
  res.json({ id: info.lastInsertRowid });
});
