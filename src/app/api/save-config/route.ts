import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      user_id, // We now track the authenticated user
      ai_name, 
      theme_color, 
      launcher_shape, 
      persona_tone, 
      system_prompt_override 
    } = body;

    if (!user_id) {
      return NextResponse.json({ error: "Unauthorized. Missing user identity." }, { status: 401 });
    }

    // Upsert safely based on the unique user_id constraint
    const { data, error } = await supabase
      .from("businesses")
      .upsert({
        user_id: user_id,
        ai_name,
        theme_color,
        launcher_shape,
        persona_tone,
        system_prompt_override,
        updated_at: new Date().toISOString(),
      }, { onConflict: "user_id" })
      .select();

    if (error) throw new Error(error.message);

    return NextResponse.json({ success: true, data });

  } catch (error: any) {
    console.error("Database Write Failed:", error);
    return NextResponse.json({ error: "Failed to sync with secure database." }, { status: 500 });
  }
}