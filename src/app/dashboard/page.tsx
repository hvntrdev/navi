"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  FolderOpen, 
  Sliders, 
  Code2, 
  BarChart3, 
  Upload, 
  FileText, 
  Check, 
  Copy, 
  Sparkles, 
  Globe, 
  Minus
} from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("knowledge");
  const [copied, setCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Customizer State Matrix
  const [hexColor, setHexColor] = useState("#111827");
  const [fontFamily, setFontFamily] = useState("Inter, sans-serif");
  const [launcherShape, setLauncherShape] = useState("50%");
  const [aiName, setAiName] = useState("Atlas");
  const [personaTone, setPersonaTone] = useState("concierge");
  const [promptOverride, setPromptOverride] = useState("");

  // Simulated Document State Linked to Schema Nodes
  const [documents] = useState([
    { name: "return-policy-2026.pdf", size: "2.4 MB", date: "May 28, 2026", status: "Synced" },
    { name: "product-spec-manual-v4.docx", size: "4.1 MB", date: "May 24, 2026", status: "Synced" },
  ]);

  // Replace this exact text block with your real Supabase business table UUID
  const testBusinessId = "cbd841a0-e321-412b-bc19-5415f36e4000";
  
  const embedCode = `<script \n  src="${typeof window !== 'undefined' ? window.location.origin : 'https://navi.com'}/navi-widget.js" \n  data-business-id="${testBusinessId}"\n  defer\n></script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCommitSettings = async () => {
    setIsSaving(true);
    try {
      const response = await fetch("/api/save-config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          business_id: testBusinessId,
          ai_name: aiName,
          theme_color: hexColor,
          launcher_shape: launcherShape,
          font_family: fontFamily,
          persona_tone: personaTone,
          system_prompt_override: promptOverride || null
        }),
      });
      
      const result = await response.json();
      if (response.ok) {
        alert("Configuration saved securely to Supabase database!");
      } else {
        alert(`Configuration save failed: ${result.error}`);
      }
    } catch (err) {
      console.error(err);
      alert("An unexpected network error occurred while writing to Supabase.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex relative overflow-hidden">
      
      {/* AMBIENT BACKGROUND REFRACTION BLOBS */}
      <div className="absolute top-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-indigo-100/40 to-purple-100/30 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-blue-100/30 to-emerald-100/20 blur-[100px] pointer-events-none" />

      {/* FIXED LIQUID GLASS SIDEBAR */}
      <aside className="w-64 border-r border-slate-200/60 bg-white/50 backdrop-blur-xl flex flex-col justify-between p-6 z-10">
        <div className="flex flex-col gap-8">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500 fill-indigo-100" />
            Navi.
          </Link>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            <button 
              onClick={() => setActiveTab("knowledge")} 
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === "knowledge" ? "bg-slate-900 text-white shadow-md shadow-slate-950/10" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}
            >
              <FolderOpen className="w-4 h-4" /> Knowledge Base
            </button>
            <button 
              onClick={() => setActiveTab("appearance")} 
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === "appearance" ? "bg-slate-900 text-white shadow-md shadow-slate-950/10" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}
            >
              <Sliders className="w-4 h-4" /> Appearance & Persona
            </button>
            <button 
              onClick={() => setActiveTab("embed")} 
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === "embed" ? "bg-slate-900 text-white shadow-md shadow-slate-950/10" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}
            >
              <Code2 className="w-4 h-4" /> Embed Snippet
            </button>
            <button 
              onClick={() => setActiveTab("insights")} 
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === "insights" ? "bg-slate-900 text-white shadow-md shadow-slate-950/10" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}
            >
              <BarChart3 className="w-4 h-4" /> Insights
            </button>
          </nav>
        </div>

        {/* User Account Info Foot */}
        <div className="pt-4 border-t border-slate-200/60 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-xs shadow-sm">
            ND
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-slate-800 truncate">Navi Demo Admin</span>
            <span className="text-[10px] text-slate-400 truncate">Pro Growth Account</span>
          </div>
        </div>
      </aside>

      {/* DASHBOARD CONTENT BODY */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto z-10 max-w-5xl">
        
        {/* TAB 1: KNOWLEDGE BASE (THE BRAIN) */}
        {activeTab === "knowledge" && (
          <div className="flex flex-col gap-8">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Knowledge Base</h1>
              <p className="text-slate-500 mt-1 text-sm">Feed text structures, public documentation layers, and local corporate file systems to your custom AI engine.</p>
            </div>

            {/* Drag & Drop File Container */}
            <div className="w-full bg-white border-2 border-dashed border-slate-200 hover:border-indigo-400 transition-colors rounded-2xl p-10 flex flex-col items-center justify-center text-center gap-4 cursor-pointer group shadow-sm bg-gradient-to-b from-white to-slate-50/30">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center shadow-sm border border-indigo-100 group-hover:scale-105 transition-transform">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-slate-800">Upload internal training documentation</h4>
                <p className="text-xs text-slate-400 mt-1">Supports PDF, DOCX, TXT, or MD up to 25MB each. (Pro Tier Account Allocation)</p>
              </div>
            </div>

            {/* Document Array Rows */}
            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Currently Ingested Files</h3>
              <div className="bg-white/70 backdrop-blur-md border border-slate-200/60 rounded-2xl overflow-hidden shadow-sm divide-y divide-slate-100">
                {documents.map((doc) => (
                  <div key={doc.name} className="p-4 flex items-center justify-between gap-4 text-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-medium text-slate-800 truncate">{doc.name}</span>
                        <span className="text-[11px] text-slate-400">{doc.size} &bull; Uploaded {doc.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 px-2 py-1 rounded-full bg-emerald-50 border border-emerald-100">
                        <Check className="w-3 h-3" /> {doc.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Website Crawler Pipeline */}
            <div className="bg-white/70 backdrop-blur-md border border-slate-200/60 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center border border-blue-100 shadow-sm shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">Automated Website Scraper Array</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Navi actively scans your global public sitemap. Last indexed: 4 hours ago.</p>
                </div>
              </div>
              <button className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-xl text-xs font-semibold transition-all shadow-sm shrink-0">
                Trigger Recrawl
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: APPEARANCE & PERSONA ENGINE */}
        {activeTab === "appearance" && (
          <div className="flex flex-col gap-8">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Appearance & Persona</h1>
              <p className="text-slate-500 mt-1 text-sm">Fine-tune how your autonomous co-pilot projects visually and communicationally.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              {/* Configuration Inputs */}
              <div className="bg-white/70 backdrop-blur-md border border-slate-200/60 rounded-2xl p-6 shadow-sm flex flex-col gap-6">
                {/* AI Agent Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">AI Co-Pilot Identifier Name</label>
                  <input 
                    type="text" 
                    value={aiName}
                    onChange={(e) => setAiName(e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                {/* Color Hex Field */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Brand Theme Sync Hex</label>
                  <div className="flex gap-3">
                    <input 
                      type="color" 
                      value={hexColor}
                      onChange={(e) => setHexColor(e.target.value)}
                      className="w-11 h-11 border rounded-xl bg-transparent cursor-pointer shadow-sm"
                    />
                    <input 
                      type="text" 
                      value={hexColor}
                      onChange={(e) => setHexColor(e.target.value)}
                      className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-mono focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Typography Select */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Typography Family</label>
                  <select 
                    value={fontFamily}
                    onChange={(e) => setFontFamily(e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-500 transition-colors"
                  >
                    <option value="Inter, sans-serif">Modern Sans (Inter)</option>
                    <option value="ui-serif, Georgia, serif">Editorial Serif (Georgia)</option>
                    <option value="'Courier New', monospace">Technical Mono (Courier)</option>
                  </select>
                </div>

                {/* Launcher Shape Layout Selection */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Launcher Boundary Shape</label>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setLauncherShape("50%")}
                      className={`flex-1 py-3 text-xs font-semibold rounded-xl border transition-all ${launcherShape === "50%" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                    >
                      True Circle
                    </button>
                    <button 
                      onClick={() => setLauncherShape("14px")}
                      className={`flex-1 py-3 text-xs font-semibold rounded-xl border transition-all ${launcherShape === "14px" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                    >
                      Bespoke Squircle
                    </button>
                  </div>
                </div>

                {/* Brand Persona Tone */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Brand Persona Tone</label>
                  <select 
                    value={personaTone}
                    onChange={(e) => setPersonaTone(e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-500 transition-colors"
                  >
                    <option value="concierge">The Concierge (Formal & Elite)</option>
                    <option value="friend">The Best Friend (Casual & Emojis)</option>
                    <option value="expert">The Expert (Data-Driven)</option>
                    <option value="custom">Custom Instructions...</option>
                  </select>
                </div>

                {/* Custom Prompts Conditionally Rendered */}
                {personaTone === "custom" && (
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">System Prompt Instructions</label>
                    <textarea 
                      value={promptOverride}
                      onChange={(e) => setPromptOverride(e.target.value)}
                      placeholder="e.g., Speak like a luxury real estate broker. Prioritize scheduled tours."
                      className="bg-white border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      rows={3}
                    />
                  </div>
                )}
                
                <button 
                  onClick={handleCommitSettings}
                  disabled={isSaving}
                  className="w-full bg-slate-900 text-white text-center py-3 rounded-xl text-xs font-semibold hover:bg-slate-800 transition-all shadow-md mt-2 disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                  {isSaving ? "Syncing to Database..." : "Commit Appearance Node Updates"}
                </button>
              </div>

              {/* LIVE REPRODUCIBLE PREVIEW BLOCK */}
              <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl min-h-[440px] flex flex-col justify-between relative overflow-hidden" style={{ fontFamily: fontFamily }}>
                <div className="absolute top-[-20%] left-[-20%] w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />
                
                {/* Header Mock */}
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <div className="w-8 h-8 rounded-xl font-bold flex items-center justify-center text-xs shadow-md transition-colors duration-300" style={{ backgroundColor: hexColor }}>
                    {aiName[0] || 'N'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-wide">{aiName} Co-Pilot</h4>
                    <p className="text-[10px] text-slate-400 capitalize">{personaTone} Mode Active</p>
                  </div>
                </div>

                {/* Chat Mock Stream */}
                <div className="flex-1 flex flex-col gap-3 justify-center py-6">
                  <div className="bg-white/10 border border-white/5 max-w-[85%] rounded-2xl rounded-tl-sm p-3.5 text-xs text-slate-200 leading-relaxed">
                    Hello! I am your production agent <span className="font-bold text-white">{aiName}</span>. My system frame has compiled your metrics smoothly.
                  </div>
                </div>

                {/* Floating Node Anchor Simulator */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-[10px] text-slate-500 tracking-wider font-mono">LIVE PREVIEW STATE</span>
                  <div 
                    className="w-10 h-10 shadow-lg flex items-center justify-center text-white transition-all duration-300" 
                    style={{ backgroundColor: hexColor, borderRadius: launcherShape }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CODE SNIPPET EMBED GENERATOR */}
        {activeTab === "embed" && (
          <div className="flex flex-col gap-8">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Embed Snippet</h1>
              <p className="text-slate-500 mt-1 text-sm">Inject your custom liquid-glass white-label framework directly into any external HTML architecture.</p>
            </div>

            <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Code2 className="w-4 h-4" />
              </div>
              <div className="text-sm">
                <h4 className="font-semibold text-indigo-900">Installation Guideline</h4>
                <p className="text-indigo-700/80 text-xs mt-1 leading-relaxed">
                  Copy the specific execution script component below and paste it clean anywhere inside your target corporate web application page markup layout—ideally right inside the global HTML <code className="bg-indigo-100/60 px-1 rounded font-mono text-[11px]">&lt;head&gt;</code> element layer.
                </p>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl border border-slate-800">
              <div className="bg-slate-950 px-6 py-3 border-b border-slate-800/60 flex items-center justify-between">
                <span className="text-[11px] font-mono tracking-wider font-semibold text-slate-500">HTML SCRIPT LAYOUT EXTENSION</span>
                <button 
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-xs font-semibold"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" /> <span className="text-emerald-400">Copied Core</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-6 overflow-x-auto text-xs font-mono text-indigo-200/90 leading-relaxed bg-slate-900/40">
                <code>{embedCode}</code>
              </pre>
            </div>
          </div>
        )}

        {/* TAB 4: KNOWLEDGE GAP INSIGHTS */}
        {activeTab === "insights" && (
          <div className="flex flex-col gap-8">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Knowledge Gap Analytics</h1>
              <p className="text-slate-500 mt-1 text-sm">Deconstruct user interaction matrices to identify operational search structural blindspots.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white/70 border border-slate-200/60 rounded-2xl p-6 shadow-sm flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">Conversations Evaluated</span>
                <span className="text-4xl font-semibold tracking-tight text-slate-900">1,482</span>
                <span className="text-[11px] text-emerald-600 mt-2 font-medium flex items-center gap-1">&bull; +24% interaction scaling vs last week</span>
              </div>
              <div className="bg-white/70 border border-slate-200/60 rounded-2xl p-6 shadow-sm flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">Identified Search Blindspots</span>
                <span className="text-4xl font-semibold tracking-tight text-slate-900">3 Core Nodes</span>
                <span className="text-[11px] text-indigo-600 mt-2 font-medium flex items-center gap-1">&bull; Structural documents suggested below</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Automated Content Engineering Insights</h3>
              
              <div className="bg-white/70 backdrop-blur-md border border-slate-200/60 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                <div className="flex gap-3 items-start">
                  <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-500 flex items-center justify-center border border-indigo-100 shrink-0 shadow-sm">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-xs">
                    <h5 className="font-semibold text-slate-800">Critical Gap Node: &quot;International Shipping Inquiries&quot;</h5>
                    <p className="text-slate-500 mt-1 leading-relaxed">
                      14 user queries triggered fallbacks this week relating to custom structural duties or transatlantic postage metrics. Your public site index contains 0 references to global distributions.
                    </p>
                    <div className="mt-3 flex gap-2">
                      <button className="bg-slate-950 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-slate-800 transition-colors">
                        Auto-Draft Policy Base
                      </button>
                      <button 
                        onClick={() => setActiveTab("knowledge")} 
                        className="bg-white border border-slate-200 hover:bg-slate-50 px-3 py-1.5 rounded-lg text-slate-600 font-medium transition-colors"
                      >
                        Upload Custom Doc
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}