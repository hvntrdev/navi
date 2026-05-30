import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createEmbedding } from "@/lib/embeddings";
import { generateChatResponse } from "@/lib/chat";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function POST(request: NextRequest) {
  try {
    // 1. We added current_page here to catch the data from the widget
    const { business_id, message, current_page } = await request.json();

    if (!business_id || !message?.trim()) {
      return NextResponse.json(
        { error: "business_id and message are required" },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const { data: business } = await supabase
      .from("businesses")
      .select("id, name")
      .eq("id", business_id)
      .single();

    if (!business) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    const queryEmbedding = await createEmbedding(message);

    const { data: matches, error } = await supabase.rpc("match_documents", {
      query_embedding: queryEmbedding,
      match_business_id: business_id,
      match_count: 5,
    });

    if (error) {
      console.error("Vector search error:", error);
      return NextResponse.json({ error: "Search failed" }, { status: 500 });
    }

    const contextChunks = (matches ?? []).map(
      (m: { content_chunk: string }) => m.content_chunk
    );

    // 2. We are now passing the current_page and business name into the chat function!
    const response = await generateChatResponse(message, contextChunks, current_page, business.name);

    return NextResponse.json({ response }, { headers: corsHeaders });
  } catch (err) {
    console.error("Chat error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500, headers: corsHeaders }
    );
  }
}
