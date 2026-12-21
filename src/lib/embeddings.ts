import OpenAI from "openai";
import { Problem } from "./access";
export function provider() {
  if (!process.env.OPENAI_API_KEY)
    throw new Problem(503, "OpenAI is not configured. No request was sent.");
  return new OpenAI({ timeout: 12000, maxRetries: 0 });
}
export async function createEmbedding(text: string) {
  const result = await provider().embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });
  return result.data[0].embedding;
}
