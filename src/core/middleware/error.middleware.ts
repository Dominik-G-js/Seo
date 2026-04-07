import { ErrorRequestHandler } from "express";
import { AppError } from "../errors/app-error";
import { env } from "../config/env.config";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    const body: Record<string, unknown> = {
      code: err.code,
      message: err.message,
    };
    if (err.details) body.details = err.details;
    res.status(err.statusCode).json({ error: body });
    return;
  }

  console.error("Unhandled error:", err);

  res.status(500).json({
    error: {
      code: "INTERNAL_ERROR",
      message:
        env.NODE_ENV === "production"
          ? "An unexpected error occurred"
          : (err as Error).message,
    },
  });
};
