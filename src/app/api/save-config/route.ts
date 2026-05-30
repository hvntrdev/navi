import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase client using your secure environment keys
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      business_id, 
      ai_name, 
      theme_color, 
      launcher_shape, 
      font_family, 
      persona_tone, 
      system_prompt_override 
    } = body;

    if (!business_id) {
      return NextResponse.json({ error: "Missing business_id reference node" }, { status: 400 });
    }

    // Update the business row securely using the master ID anchor
    const { data, error } = await supabase
      .from("businesses")
      .update({
        ai_name,
        theme_color,
        launcher_shape,
        font_family,
        persona_tone,
        system_prompt_override
      })
      .eq("id", business_id)
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, updatedNode: data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}