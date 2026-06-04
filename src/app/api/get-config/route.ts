import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const businessId = searchParams.get("business_id");

    if (!businessId) {
      return NextResponse.json({ error: "Missing business_id parameter" }, { status: 400 });
    }

    // Fetch the specific widget settings for this business
    const { data, error } = await supabase
      .from("businesses")
      .select("ai_name, theme_color, launcher_shape, font_family, persona_tone")
      .eq("id", businessId)
      .single();

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Configuration Fetch Failed:", error);
    return NextResponse.json({ error: "Unable to retrieve configuration." }, { status: 500 });
  }
}