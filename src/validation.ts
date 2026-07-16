import z from "zod";

export const Validation = (schema: z.ZodObject) => {
  return (req: any, res: any, next: any) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json(result.error);
    }
    next();
  }
}
