import { RequestHandler } from "express";
import { AppError } from "../../core/errors/app-error";
import { processCsv } from "./bulk.service";
import { bulkOptionsSchema } from "./bulk.schema";

export const uploadCsv: RequestHandler = async (req, res, next) => {
  try {
    if (!req.is("multipart/form-data") && !req.is("text/csv")) {
      throw AppError.badRequest(
        "Expected multipart/form-data with a CSV file or text/csv body"
      );
    }

    const chunks: Buffer[] = [];

    // Handle raw CSV body
    if (req.is("text/csv")) {
      for await (const chunk of req) {
        chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
      }
    } else {
      // For multipart, we rely on the raw body middleware
      // The file is expected as the raw body of the 'file' field
      throw AppError.badRequest(
        "Send CSV as text/csv body with Content-Type: text/csv"
      );
    }

    const buffer = Buffer.concat(chunks);
    if (buffer.length === 0) {
      throw AppError.badRequest("Empty CSV body");
    }

    const options = bulkOptionsSchema.parse({
      tone: req.query.tone,
      language: req.query.language,
    });

    const results = await processCsv(buffer, options);

    const succeeded = results.filter((r) => r.content).length;
    const failed = results.filter((r) => r.error).length;

    res.json({
      success: true,
      data: {
        summary: { total: results.length, succeeded, failed },
        results,
      },
    });
  } catch (err) {
    next(err);
  }
};
