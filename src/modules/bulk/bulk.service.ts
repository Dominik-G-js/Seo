import { parse } from "csv-parse/sync";
import { generateProductContent } from "../../clients/openai.client";
import { AppError } from "../../core/errors/app-error";
import { BulkResultItem, ProductInput } from "../../core/types";

interface CsvRow {
  name?: string;
  category?: string;
  features?: string;
}

function parseCsv(buffer: Buffer): CsvRow[] {
  return parse(buffer, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });
}

function rowToProductInput(
  row: CsvRow,
  options?: { tone?: string; language?: string }
): ProductInput {
  if (!row.name || !row.category || !row.features) {
    throw new Error("CSV must have columns: name, category, features");
  }
  return {
    name: row.name,
    category: row.category,
    features: row.features.split(";").map((f) => f.trim()).filter(Boolean),
    tone: options?.tone,
    language: options?.language,
  };
}

export async function processCsv(
  buffer: Buffer,
  options?: { tone?: string; language?: string }
): Promise<BulkResultItem[]> {
  const rows = parseCsv(buffer);

  if (rows.length === 0) {
    throw AppError.badRequest("CSV file is empty");
  }

  if (rows.length > 50) {
    throw AppError.badRequest("CSV exceeds maximum of 50 rows");
  }

  const results: BulkResultItem[] = [];

  for (let i = 0; i < rows.length; i++) {
    try {
      const input = rowToProductInput(rows[i], options);
      const content = await generateProductContent(input);
      results.push({ row: i + 1, input, content });
    } catch (err) {
      results.push({
        row: i + 1,
        input: {
          name: rows[i].name ?? "",
          category: rows[i].category ?? "",
          features: [],
        },
        error: (err as Error).message,
      });
    }
  }

  return results;
}
