export class AppError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number = 500,
    public readonly code: string = "INTERNAL_ERROR",
    public readonly details?: unknown
  ) {
    super(message);
    this.name = "AppError";
  }

  static badRequest(message: string, details?: unknown) {
    return new AppError(message, 400, "BAD_REQUEST", details);
  }

  static validation(message: string, details?: unknown) {
    return new AppError(message, 422, "VALIDATION_ERROR", details);
  }

  static aiService(message: string, details?: unknown) {
    return new AppError(message, 502, "AI_SERVICE_ERROR", details);
  }

  static rateLimit(message: string) {
    return new AppError(message, 429, "RATE_LIMIT");
  }
}
