import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// We use the SERVICE_ROLE_KEY here because this is a secure server-side operation
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      business_id, 
      ai_name, 
      theme_color, 
      launcher_shape, 
      font_family, 
      persona_tone, 
      system_prompt_override 
    } = body;

    // Security check
    if (!business_id) {
      return NextResponse.json({ error: "Missing business identity node." }, { status: 400 });
    }

    // Upsert the configuration into the database
    const { data, error } = await supabase
      .from("businesses")
      .upsert({
        id: business_id,
        ai_name,
        theme_color,
        launcher_shape,
        font_family,
        persona_tone,
        system_prompt_override,
        updated_at: new Date().toISOString(),
      })
      .select();

    if (error) {
      throw new Error(error.message);
    }

    return NextResponse.json({ 
      success: true, 
      message: "Configuration committed successfully.",
      data 
    });

  } catch (error: any) {
    console.error("Database Write Failed:", error);
    return NextResponse.json({ error: "Failed to sync with core database." }, { status: 500 });
  }
}