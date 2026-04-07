import { generateProductContent } from "../../clients/openai.client";
import { GeneratedContent, ProductInput } from "../../core/types";

export async function generateContent(
  input: ProductInput
): Promise<GeneratedContent> {
  return generateProductContent(input);
}
