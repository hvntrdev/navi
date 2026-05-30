import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get("business_id");

    if (!businessId) {
      return NextResponse.json({ error: "Missing business_id" }, { status: 400, headers: corsHeaders });
    }

    const supabase = createAdminClient();

    // Select our brand new customization columns along with the name and message!
    const { data: business, error } = await supabase
      .from("businesses")
      .select("name, greeting_message, theme_color, widget_shape, font_family")
      .eq("id", businessId)
      .single();

    if (error || !business) {
      return NextResponse.json({ error: "Business configuration not found" }, { status: 404, headers: corsHeaders });
    }

    // Return the custom parameters directly to the navi-widget.js script
    return NextResponse.json({
      name: business.name,
      greeting_message: business.greeting_message,
      theme_color: business.theme_color || "#111827",
      widget_shape: business.widget_shape || "50%",
      font_family: business.font_family || "Inter, sans-serif"
    }, { headers: corsHeaders });

  } catch (err) {
    console.error("Widget config error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500, headers: corsHeaders });
  }
}