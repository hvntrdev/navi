"use client";

import { useState, useEffect } from "react";
import { Sparkles, Save, CheckCircle2, AlertCircle, Palette, Bot, Sliders } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase Auth for the frontend
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

export default function DashboardPage() {
  const router = useRouter();
  
  // Dynamic Authentication State
  const [userId, setUserId] = useState<string | null>(null);
  const [businessId, setBusinessId] = useState<string | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  // Configuration State
  const [aiName, setAiName] = useState("Navi");
  const [themeColor, setThemeColor] = useState("#111827");
  const [launcherShape, setLauncherShape] = useState("50%");
  const [personaTone, setPersonaTone] = useState("concierge");
  const [systemPrompt, setSystemPrompt] = useState("");

  // UI Status State
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // 1. Authenticate user and load their specific configuration
  useEffect(() => {
    async function authenticateAndLoad() {
      try {
        // Check if someone is legally logged in
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        
        if (authError || !user) {
          router.push("/login"); // Kick them out to the login page if not
          return;
        }
        
        setUserId(user.id);

        // Fetch their personal database row using their user_id
        const { data } = await supabase
          .from("businesses")
          .select("*")
          .eq("user_id", user.id)
          .single();
        
        if (data) {
          setBusinessId(data.id); // Save the database ID for the widget script
          if (data.ai_name) setAiName(data.ai_name);
          if (data.theme_color) setThemeColor(data.theme_color);
          if (data.launcher_shape) setLauncherShape(data.launcher_shape);
          if (data.persona_tone) setPersonaTone(data.persona_tone);
          if (data.system_prompt_override) setSystemPrompt(data.system_prompt_override);
        }
      } catch (err) {
        console.error("Error loading config:", err);
      } finally {
        setIsLoadingAuth(false);
      }
    }
    authenticateAndLoad();
  }, [router]);

  // 2. Save configuration updates securely tied to their User ID
  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    
    setIsSaving(true);
    setStatusMessage(null);

    try {
      const response = await fetch("/api/save-config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          ai_name: aiName,
          theme_color: themeColor,
          launcher_shape: launcherShape,
          persona_tone: personaTone,
          system_prompt_override: systemPrompt,
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Save operation failed.");

      setStatusMessage({ type: "success", text: "Configuration locked and secured!" });
    } catch (error: any) {
      setStatusMessage({ type: "error", text: error.message || "Something went wrong." });
    } finally {
      setIsSaving(false);
      setTimeout(() => setStatusMessage(null), 4000);
    }
  };

  // Show a loading screen while checking the vault door
  if (isLoadingAuth) {
    return <div className="min-h-screen flex items-center justify-center text-slate-500 font-semibold animate-pulse">Decrypting access...</div>;
  }

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mb-1">
              <Sparkles className="w-4 h-4" /> Command Center
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Agent Configuration</h1>
            <p className="text-slate-500 text-sm mt-1">Customize your AI concierge appearance and engine behaviors.</p>
          </div>
          <button 
            onClick={async () => {
              await supabase.auth.signOut();
              router.push("/login");
            }}
            className="text-sm font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 px-4 py-2 rounded-xl border border-rose-100 transition-colors"
          >
            Sign Out
          </button>
        </header>

        {/* NOTIFICATION BANNER */}
        {statusMessage && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-medium flex items-center gap-3 animate-fadeIn border ${
            statusMessage.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-rose-50 border-rose-200 text-rose-700"
          }`}>
            {statusMessage.type === "success" ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            {statusMessage.text}
          </div>
        )}

        {/* CONFIGURATION FORM */}
        <form onSubmit={handleSaveConfig} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT & CENTER PANELS: CONTROLS */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* Identity & Logic */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2 mb-4">
                <Bot className="w-4 h-4 text-slate-400" /> Identity & Branding
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">AI Assistant Name</label>
                  <input type="text" value={aiName} onChange={(e) => setAiName(e.target.value)} className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"/>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Persona Tone</label>
                  <select value={personaTone} onChange={(e) => setPersonaTone(e.target.value)} className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all">
                    <option value="concierge">Professional Concierge</option>
                    <option value="aggressive_sales">Aggressive Sales Closer</option>
                    <option value="support_expert">Technical Support Expert</option>
                    <option value="minimalist">Ultra-Minimal Stark</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Base System Prompt Override</label>
                <textarea value={systemPrompt} onChange={(e) => setSystemPrompt(e.target.value)} placeholder="e.g., You are a luxury watch expert. Never mention competitors..." rows={4} className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all resize-none"/>
              </div>
            </div>

            {/* Visual Interface Elements */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2 mb-4">
                <Palette className="w-4 h-4 text-slate-400" /> Visual Interface Customization
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Theme Accent Color</label>
                  <div className="flex items-center gap-3">
                    <input type="color" value={themeColor} onChange={(e) => setThemeColor(e.target.value)} className="w-10 h-10 rounded-xl cursor-pointer border border-slate-200"/>
                    <input type="text" value={themeColor} onChange={(e) => setThemeColor(e.target.value)} className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-mono w-32 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"/>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Launcher Icon Corner Radius</label>
                  <select value={launcherShape} onChange={(e) => setLauncherShape(e.target.value)} className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all">
                    <option value="50%">Perfect Circle</option>
                    <option value="12px">Squircle (Rounded Box)</option>
                    <option value="0px">Sharp Square</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: LIVE PREVIEW, WIDGET EMBED, & SAVE BUTTON */}
          <div className="flex flex-col gap-6">
            
            {/* WIDGET EMBED GENERATOR */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-white sticky top-6">
              <h2 className="text-base font-semibold flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-indigo-400" /> Deploy Your Widget
              </h2>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Copy and paste this snippet into the <code>&lt;head&gt;</code> or <code>&lt;body&gt;</code> of your website (Shopify, WordPress, Webflow) to make your AI live.
              </p>
              
              <div className="bg-black/50 border border-slate-700/50 rounded-xl p-4 relative group mb-6">
                <code className="text-xs text-emerald-400 font-mono break-all">
                  {``}
                  <br />
                  {`<script src="https://your-vercel-domain.com/widget.js" data-business-id="${businessId || "loading..."}" defer></script>`}
                </code>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    navigator.clipboard.writeText(`<script src="https://your-vercel-domain.com/widget.js" data-business-id="${businessId}" defer></script>`);
                    alert("Widget code copied to clipboard!");
                  }}
                  className="absolute top-3 right-3 bg-slate-800 hover:bg-slate-700 text-xs px-3 py-1.5 rounded-lg font-medium transition-colors border border-slate-600"
                >
                  Copy Code
                </button>
              </div>

              <hr className="border-slate-800 mb-6" />

              <div>
                <h2 className="text-base font-semibold text-white flex items-center gap-2 mb-2">
                  <Sliders className="w-4 h-4 text-slate-400" /> Security Locked
                </h2>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  Your session is authenticated. Any changes committed here will securely update only your exclusive database row.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full bg-indigo-600 text-white py-3.5 rounded-xl text-sm font-semibold hover:bg-indigo-500 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-70 group"
              >
                <Save className="w-4 h-4" />
                {isSaving ? "Encrypting & Saving..." : "Commit Secure Profile"}
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}