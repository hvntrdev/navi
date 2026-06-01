import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import OpenAI from "openai";

// Initialize external clients securely
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

export async function POST(req: Request) {
  try {
    const { messages, cartState, businessId } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid message payload" }, { status: 400 });
    }

    if (!businessId) {
      return NextResponse.json({ error: "Missing business identity node" }, { status: 400 });
    }

    // Extract the user's latest question to search the database
    const lastUserMessage = messages.filter((m: any) => m.role === "user").pop()?.content || "";
    let contextPayload = "";

    // Step 1: Vectorize the user's question if it exists
    if (lastUserMessage) {
      const embeddingResponse = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: lastUserMessage,
        encoding_format: "float",
      });
      const queryEmbedding = embeddingResponse.data[0].embedding;

      // Step 2: Search Supabase for the closest matching document chunks
      const { data: matchedChunks, error: matchError } = await supabase.rpc("match_document_chunks", {
        query_embedding: queryEmbedding,
        match_threshold: 0.7, // 70% similarity threshold
        match_count: 5,       // Pull the top 5 most relevant paragraphs
        p_business_id: businessId
      });

      if (matchError) {
        console.error("Vector Search Failed:", matchError);
      } else if (matchedChunks && matchedChunks.length > 0) {
        // Compile the matched chunks into a single readable string for the AI
        contextPayload = matchedChunks.map((chunk: any) => chunk.content).join("\n\n");
      }
    }

    // Step 3: Dynamic System Prompt Injection
    // This feeds the AI the cart state AND the retrieved document context securely
    const systemPrompt = `You are a highly professional, helpful AI co-pilot for a business.
    Keep your answers concise, accurate, and perfectly formatted. Do not break character.
    
    ${cartState ? `\n--- LIVE CART DATA ---\nThe user currently has these items in their shopping cart: [${cartState}]. Use this context to personalize your responses. If they ask for a discount, offer code SAVE10.` : ''}
    
    ${contextPayload ? `\n--- INTERNAL KNOWLEDGE BASE ---\nUse the following verified company information to answer the user's query accurately:\n\n${contextPayload}\n\nIf the information needed to answer the question is not in this knowledge base, kindly inform the user that you don't have that specific data right now.` : ''}`;

    // Step 4: Request the streaming completion from gpt-4o
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      stream: true,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages
      ],
    });

    // Step 5: Create a ReadableStream to pipe the generation directly to the frontend
    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of response) {
          const content = chunk.choices[0]?.delta?.content || "";
          if (content) {
            controller.enqueue(new TextEncoder().encode(content));
          }
        }
        controller.close();
      },
    });

    // Return the stream with Server-Sent Events headers
    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });

  } catch (error: any) {
    console.error("AI Generation Pipeline Failed:", error);
    return NextResponse.json({ error: "Core engine failure." }, { status: 500 });
  }
}
