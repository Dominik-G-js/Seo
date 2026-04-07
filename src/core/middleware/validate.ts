import { RequestHandler } from "express";
import { ZodSchema, ZodError } from "zod";
import { AppError } from "../errors/app-error";

export function validate(schema: ZodSchema): RequestHandler {
  return (req, _res, next) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        next(
          AppError.validation("Validation failed", err.flatten().fieldErrors)
        );
        return;
      }
      next(err);
    }
  };
}
