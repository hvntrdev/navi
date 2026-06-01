import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url) {
      return NextResponse.json({ error: "A valid URL string is required." }, { status: 400 });
    }

    // Ensure the URL is properly formatted for the fetch request
    const targetUrl = url.startsWith("http") ? url : `https://${url}`;
    
    // Fetch the raw HTML of the client's target website
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent": "Navi-Enterprise-Bot/1.0",
      },
      next: { revalidate: 0 } // Bypass Next.js aggressive caching
    });
    
    const html = await response.text();

    // 1. EXTRACT THE BRAND COLOR
    // Looks for the <meta name="theme-color" content="#XXXXXX"> tag
    const themeColorMatch = html.match(/<meta[^>]*name=["']theme-color["'][^>]*content=["']([^"']*)["'][^>]*>/i);
    let themeColor = themeColorMatch ? themeColorMatch[1] : null;

    // 2. EXTRACT THE BRAND NAME
    // Looks for the <title> tag and cleans it up (e.g., "Acme Corp | Home" -> "Acme Corp")
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    let aiName = "Atlas"; // Fallback default
    
    if (titleMatch && titleMatch[1]) {
      // Split by common title separators to isolate just the brand name
      const rawTitle = titleMatch[1];
      const cleanTitle = rawTitle.split(/\||-|:/)[0].trim();
      if (cleanTitle) {
        aiName = cleanTitle;
      }
    }

    // 3. EXTRACT THE LAUNCHER SHAPE INFERENCE
    // If we detect a modern SaaS framework like Next.js or Tailwind in the source code, 
    // we default to the modern "squircle". Otherwise, traditional circle.
    const isModernTech = html.includes('next/dist') || html.includes('tailwind');
    const launcherShape = isModernTech ? "16px" : "50%";

    return NextResponse.json({ 
      success: true, 
      themeColor: themeColor || "#111827", // Falls back to your dark slate if no tag exists
      aiName,
      launcherShape
    });

  } catch (error: any) {
    console.error("Magic Scraper Failed:", error);
    return NextResponse.json({ error: "Failed to parse target DOM layer." }, { status: 500 });
  }
}