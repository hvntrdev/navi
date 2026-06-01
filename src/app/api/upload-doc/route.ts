import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import OpenAI from "openai";

// -- BEGIN SERVERLESS POLYFILL FIX --
// This tricks the PDF parser into thinking it has access to browser rendering tools
if (typeof global !== "undefined") {
  if (!(global as any).DOMMatrix) (global as any).DOMMatrix = class DOMMatrix {};
  if (!(global as any).Path2D) (global as any).Path2D = class Path2D {};
  if (!(global as any).ImageData) (global as any).ImageData = class ImageData {};
}
// -- END SERVERLESS POLYFILL FIX --

const pdfParse = require("pdf-parse");

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Helper function to chop large text into manageable paragraphs
function chunkText(text: string, chunkSize: number = 1000): string[] {
  const chunks = [];
  let i = 0;
  while (i < text.length) {
    chunks.push(text.slice(i, i + chunkSize));
    i += chunkSize;
  }
  return chunks;
}

export async function POST(req: Request) {
  try {
    // 1. Extract the file and business ID from the incoming form data
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const businessId = formData.get("business_id") as string;

    if (!file || !businessId) {
      return NextResponse.json({ error: "Missing file or business ID" }, { status: 400 });
    }

    // 2. Convert the PDF file into a raw buffer and parse the text
    const buffer = Buffer.from(await file.arrayBuffer());
    const pdfData = await pdfParse(buffer);
    const rawText = pdfData.text;

    // 3. Chop the extracted text into 1000-character chunks
    const chunks = chunkText(rawText);
    let insertedCount = 0;

    // 4. Process each chunk through OpenAI's embedding model
    for (const chunk of chunks) {
      // Clean up whitespace to save tokens
      const cleanChunk = chunk.replace(/\n/g, " ").trim();
      if (cleanChunk.length < 10) continue; 

      // Request the vector mapping from OpenAI
      const embeddingResponse = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: cleanChunk,
        encoding_format: "float",
      });

      const embedding = embeddingResponse.data[0].embedding;

      // 5. Store the text chunk and its mathematical vector in Supabase
      const { error: dbError } = await supabase
        .from("document_chunks")
        .insert({
          business_id: businessId,
          file_name: file.name,
          content: cleanChunk,
          embedding: embedding,
        });

      if (dbError) throw new Error(dbError.message);
      insertedCount++;
    }

    return NextResponse.json({ 
      success: true, 
      message: `Successfully vectorized and stored ${insertedCount} document chunks.` 
    });

  } catch (error: any) {
    console.error("Vector Ingestion Failed:", error);
    return NextResponse.json({ error: "Failed to process document." }, { status: 500 });
  }
}