import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("businesses")
    .select("id, name, website_url, crawl_status, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ businesses: data });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, website_url } = await request.json();

  if (!name?.trim() || !website_url?.trim()) {
    return NextResponse.json(
      { error: "name and website_url are required" },
      { status: 400 }
    );
  }

  let url = website_url.trim();
  if (!url.startsWith("http")) url = `https://${url}`;

  const { data, error } = await supabase
    .from("businesses")
    .insert({ user_id: user.id, name: name.trim(), website_url: url })
    .select("id, name, website_url, crawl_status")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ business: data });
}
