import OpenAI from "openai";
import { env } from "../core/config/env.config";
import { AppError } from "../core/errors/app-error";
import { GeneratedContent, ProductInput } from "../core/types";

const client = new OpenAI({
  apiKey: env.OPENROUTER_API_KEY,
  baseURL: env.OPENROUTER_BASE_URL,
  maxRetries: 0,
  timeout: env.AI_TIMEOUT_MS,
  defaultHeaders: {
    "HTTP-Referer": "https://aiseo.local",
    "X-Title": "AIseo Content Generator",
  },
});

const SYSTEM_PROMPT = `You are an expert e-commerce SEO copywriter. Generate product content that is compelling, SEO-optimized, and conversion-focused. Always respond with valid JSON matching this exact structure:
{
  "title": "string",
  "description": "string (2-3 paragraphs)",
  "seoKeywords": ["string"],
  "metaDescription": "string (max 160 chars)"
}`;

function buildUserPrompt(input: ProductInput): string {
  const parts = [
    `Product: ${input.name}`,
    `Category: ${input.category}`,
    `Key Features: ${input.features.join(", ")}`,
  ];
  if (input.tone) parts.push(`Tone: ${input.tone}`);
  if (input.language) parts.push(`Language: ${input.language}`);
  return parts.join("\n");
}

export async function generateProductContent(
  input: ProductInput
): Promise<GeneratedContent> {
  try {
    const response = await client.chat.completions.create({
      model: input.model || env.AI_MODEL,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(input) },
      ],
      temperature: 0.7,
      max_tokens: 1024,
    });

    const raw = response.choices[0]?.message?.content;
    if (!raw) {
      throw AppError.aiService("Empty response from AI");
    }

    const parsed = JSON.parse(raw);

    // Some models return keywords as a single string instead of an array
    if (typeof parsed.seoKeywords === "string") {
      parsed.seoKeywords = parsed.seoKeywords
        .split(/,|;|\n/)
        .map((k: string) => k.trim())
        .filter(Boolean);
    }

    return parsed as GeneratedContent;
  } catch (err) {
    if (err instanceof AppError) throw err;

    if (err instanceof OpenAI.APIError) {
      if (err.status === 429) {
        throw AppError.rateLimit("Rate limit exceeded. Try again later.");
      }
      throw AppError.aiService(`AI API error: ${err.message}`, {
        status: err.status,
      });
    }

    throw AppError.aiService("Failed to generate content", {
      cause: (err as Error).message,
    });
  }
}
