import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { crawlWebsite } from "@/lib/crawl";
import { chunkText } from "@/lib/chunk";
import { createEmbeddings } from "@/lib/embeddings";

const BATCH_SIZE = 20;

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { business_id } = await request.json();
  if (!business_id) {
    return NextResponse.json({ error: "business_id required" }, { status: 400 });
  }

  const { data: business } = await supabase
    .from("businesses")
    .select("id, website_url, user_id")
    .eq("id", business_id)
    .eq("user_id", user.id)
    .single();

  if (!business) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 });
  }

  const admin = createAdminClient();

  await admin
    .from("businesses")
    .update({ crawl_status: "crawling" })
    .eq("id", business_id);

  try {
    const pages = await crawlWebsite(business.website_url);

    await admin.from("documents").delete().eq("business_id", business_id);

    const allChunks: { url: string; content: string }[] = [];
    for (const page of pages) {
      const chunks = chunkText(page.markdown);
      for (const chunk of chunks) {
        allChunks.push({ url: page.url, content: chunk });
      }
    }

    for (let i = 0; i < allChunks.length; i += BATCH_SIZE) {
      const batch = allChunks.slice(i, i + BATCH_SIZE);
      const texts = batch.map((c) => c.content);
      const embeddings = await createEmbeddings(texts);

      const rows = batch.map((chunk, idx) => ({
        business_id,
        url: chunk.url,
        content_chunk: chunk.content,
        embedding: embeddings[idx],
      }));

      const { error: insertError } = await admin.from("documents").insert(rows);
      if (insertError) throw insertError;
    }

    await admin
      .from("businesses")
      .update({ crawl_status: "ready" })
      .eq("id", business_id);

    return NextResponse.json({
      success: true,
      pages: pages.length,
      chunks: allChunks.length,
    });
  } catch (err) {
    console.error("Crawl error:", err);
    await admin
      .from("businesses")
      .update({ crawl_status: "failed" })
      .eq("id", business_id);

    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Crawl failed" },
      { status: 500 }
    );
  }
}
