import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: NextRequest) {
  try {
    const { business_id, theme_color, widget_shape, font_family } = await request.json();

    if (!business_id) {
      return NextResponse.json({ error: "Missing business_id" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // Update the existing columns in Supabase for this business ID
    const { error } = await supabase
      .from("businesses")
      .update({
        theme_color,
        widget_shape,
        font_family,
      })
      .eq("id", business_id);

    if (error) {
      console.error("Supabase update error:", error);
      return NextResponse.json({ error: "Failed to save configuration" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Save config error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}