import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(request: NextRequest) {
  const businessId = request.nextUrl.searchParams.get("business_id");

  if (!businessId) {
    return NextResponse.json({ error: "business_id required" }, { status: 400 });
  }

  const supabase = createAdminClient();

  const { data: business, error } = await supabase
    .from("businesses")
    .select("id, name, theme_color, greeting_message")
    .eq("id", businessId)
    .single();

  if (error || !business) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 });
  }

  return NextResponse.json(
    {
      business_id: business.id,
      name: business.name,
      theme_color: business.theme_color ?? "#2563eb",
      greeting_message:
        business.greeting_message ?? "Hi! Ask me anything about our website.",
    },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
