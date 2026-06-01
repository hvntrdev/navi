"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  FolderOpen, Sliders, Code2, BarChart3, Upload, FileText, Check, 
  Copy, Sparkles, Globe, Minus, ChevronUp, Plus, Users, CreditCard, LogOut, Wand2, Loader2 
} from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("knowledge");
  const [copied, setCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  
  // Active Workspace State
  const [activeWorkspace, setActiveWorkspace] = useState("Acme Corp");

  // Customizer State
  const [hexColor, setHexColor] = useState("#111827");
  const [fontFamily, setFontFamily] = useState("Inter, sans-serif");
  const [launcherShape, setLauncherShape] = useState("50%");
  const [aiName, setAiName] = useState("Atlas");
  const [personaTone, setPersonaTone] = useState("concierge");
  const [promptOverride, setPromptOverride] = useState("");

  // Magic Init State
  const [magicUrl, setMagicUrl] = useState("");
  const [isMagicLoading, setIsMagicLoading] = useState(false);

  // Upload State
  const [isUploading, setIsUploading] = useState(false);

  const [documents] = useState([
    { name: "return-policy-2026.pdf", size: "2.4 MB", date: "May 28, 2026", status: "Synced" },
    { name: "product-spec-manual-v4.docx", size: "4.1 MB", date: "May 24, 2026", status: "Synced" },
  ]);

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
      if (response.ok) alert("Configuration saved securely!");
    } catch (err) {
      console.error(err);
      alert("Network error occurred.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleMagicInit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!magicUrl) return;
    
    setIsMagicLoading(true);
    try {
      const response = await fetch("/api/magic-init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: magicUrl }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setHexColor(data.themeColor);
        setAiName(data.aiName);
        setLauncherShape(data.launcherShape);
        setFontFamily("Inter, sans-serif"); 
      } else {
        alert("Could not extract brand data from that URL. Target site may have bot protection.");
      }
    } catch (error) {
      console.error(error);
      alert("Magic Init Failed. Check your network.");
    } finally {
      setIsMagicLoading(false);
    }
  };

  // THE NEW VECTOR INGESTION TRIGGER
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("business_id", testBusinessId);

    try {
      const response = await fetch("/api/upload-doc", {
        method: "POST",
        body: formData, // Notice we don't set Content-Type header here; browser does it automatically for FormData
      });
      
      const data = await response.json();
      if (data.success) {
        alert(data.message); // Will say: "Successfully vectorized and stored X chunks."
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      console.error("Upload failed", error);
      alert("Failed to connect to the ingestion pipeline.");
    } finally {
      setIsUploading(false);
      // Reset the input so you can upload the same file again if needed
      e.target.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex relative overflow-hidden pb-20 md:pb-0">
      
      {/* AMBIENT BACKGROUND REFRACTION */}
      <div className="absolute top-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-indigo-100/40 to-purple-100/30 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-blue-100/30 to-emerald-100/20 blur-[100px] pointer-events-none" />

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden md:flex w-72 border-r border-slate-200/60 bg-white/50 backdrop-blur-xl flex-col justify-between p-6 z-20 relative">
        <div className="flex flex-col gap-8">
          <Link href="/" className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500 fill-indigo-100" /> Navi.
          </Link>

          <nav className="flex flex-col gap-2">
            <button onClick={() => setActiveTab("knowledge")} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === "knowledge" ? "bg-slate-900 text-white shadow-md shadow-slate-900/10" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}>
              <FolderOpen className="w-4 h-4" /> Knowledge Base
            </button>
            <button onClick={() => setActiveTab("appearance")} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === "appearance" ? "bg-slate-900 text-white shadow-md shadow-slate-900/10" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}>
              <Sliders className="w-4 h-4" /> Appearance & Persona
            </button>
            <button onClick={() => setActiveTab("embed")} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === "embed" ? "bg-slate-900 text-white shadow-md shadow-slate-900/10" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}>
              <Code2 className="w-4 h-4" /> Embed Snippet
            </button>
            <button onClick={() => setActiveTab("insights")} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === "insights" ? "bg-slate-900 text-white shadow-md shadow-slate-900/10" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}>
              <BarChart3 className="w-4 h-4" /> Insights
            </button>
          </nav>
        </div>

        {/* ACCOUNT COMMAND MENU POP-OVER */}
        {isAccountMenuOpen && (
          <div className="absolute bottom-24 left-6 w-[calc(100%-48px)] bg-white/70 backdrop-blur-2xl border border-white/80 shadow-2xl rounded-3xl p-4 z-50 flex flex-col gap-4 animate-fadeIn">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">Active Workspace</span>
              <div className="bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                <button className="w-full flex items-center justify-between px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-semibold">
                  {activeWorkspace} <Check className="w-3.5 h-3.5" />
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-lg text-xs font-medium transition-colors border-t border-slate-100 mt-1 pt-2">
                  <Plus className="w-3.5 h-3.5" /> Add New Website
                </button>
              </div>
            </div>

            <div className="px-2 flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Vector Storage</span>
                <span className="text-slate-500">22 / 25 Files</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div className="w-[88%] h-full bg-amber-500 rounded-full" />
              </div>
              <Link href="/#pricing" className="text-[10px] font-bold text-amber-600 hover:underline mt-0.5">Upgrade to Enterprise Limits</Link>
            </div>

            <div className="h-[1px] bg-slate-200/60 w-full" />

            <div className="flex flex-col gap-1">
              <button className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg text-xs font-medium transition-colors">
                <Users className="w-4 h-4" /> Invite Team Members
              </button>
              <button className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg text-xs font-medium transition-colors">
                <CreditCard className="w-4 h-4" /> Billing & Subscriptions
              </button>
              <Link href="/login" className="flex items-center gap-2 px-3 py-2 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-medium transition-colors mt-1">
                <LogOut className="w-4 h-4" /> End Session
              </Link>
            </div>
          </div>
        )}

        <button 
          onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
          className={`pt-4 border-t border-slate-200/60 flex items-center justify-between w-full hover:opacity-80 transition-opacity ${isAccountMenuOpen ? 'opacity-100' : ''}`}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-xs shadow-sm">ND</div>
            <div className="flex flex-col text-left min-w-0">
              <span className="text-xs font-semibold text-slate-800 truncate">Navi Admin</span>
              <span className="text-[10px] text-slate-400 truncate">Pro Growth Account</span>
            </div>
          </div>
          <ChevronUp className={`w-4 h-4 text-slate-400 transition-transform ${isAccountMenuOpen ? 'rotate-180' : ''}`} />
        </button>
      </aside>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-200/60 z-50 px-6 py-4 flex justify-between items-center shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <button onClick={() => setActiveTab("knowledge")} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === "knowledge" ? "text-indigo-600" : "text-slate-400"}`}>
          <FolderOpen className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Brain</span>
        </button>
        <button onClick={() => setActiveTab("appearance")} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === "appearance" ? "text-indigo-600" : "text-slate-400"}`}>
          <Sliders className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Design</span>
        </button>
        <button onClick={() => setActiveTab("embed")} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === "embed" ? "text-indigo-600" : "text-slate-400"}`}>
          <Code2 className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Embed</span>
        </button>
        <button onClick={() => setActiveTab("insights")} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === "insights" ? "text-indigo-600" : "text-slate-400"}`}>
          <BarChart3 className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Data</span>
        </button>
      </nav>

      {/* DASHBOARD CONTENT BODY */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto z-10 w-full max-w-5xl mx-auto">
        {/* TAB 1: KNOWLEDGE BASE */}
        {activeTab === "knowledge" && (
          <div className="flex flex-col gap-6 md:gap-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Knowledge Base</h1>
              <p className="text-slate-500 mt-1 text-xs md:text-sm">Feed text structures and public documentation layers to your custom AI engine.</p>
            </div>
            
            {/* NEW ACTIVE UPLOAD DROPZONE */}
            <label className="w-full bg-white border-2 border-dashed border-slate-200 hover:border-indigo-400 transition-colors rounded-2xl p-8 md:p-10 flex flex-col items-center justify-center text-center gap-4 cursor-pointer shadow-sm relative overflow-hidden group">
              <input 
                type="file" 
                accept=".pdf" 
                className="hidden" 
                onChange={handleFileUpload} 
                disabled={isUploading} 
              />
              {isUploading ? (
                <div className="flex flex-col items-center gap-3 animate-pulse">
                  <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Shredding & Vectorizing...</h4>
                    <p className="text-xs text-slate-400 mt-1">Generating mathematical embeddings</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center shadow-sm border border-indigo-100 group-hover:scale-110 transition-transform">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Upload internal training documentation</h4>
                    <p className="text-xs text-slate-400 mt-1">Click to select PDF (Max 25MB)</p>
                  </div>
                </>
              )}
            </label>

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
                        <span className="text-[11px] text-slate-400">{doc.size}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: APPEARANCE & PERSONA */}
        {activeTab === "appearance" && (
          <div className="flex flex-col gap-6 md:gap-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Appearance</h1>
              <p className="text-slate-500 mt-1 text-xs md:text-sm">Fine-tune how your autonomous co-pilot projects visually.</p>
            </div>

            <form onSubmit={handleMagicInit} className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Wand2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-indigo-900 text-sm">Magic Initialization</h4>
                  <p className="text-indigo-700/80 text-xs mt-1 leading-relaxed">
                    Enter your live website URL. We will scrape your DOM, extract your primary brand colors, and identify your tech stack to instantly configure the perfect widget.
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <input 
                  type="url" 
                  value={magicUrl}
                  onChange={(e) => setMagicUrl(e.target.value)}
                  placeholder="https://www.your-company.com" 
                  className="flex-1 bg-white border border-indigo-200/60 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 transition-colors shadow-sm"
                  required
                />
                <button 
                  type="submit" 
                  disabled={isMagicLoading}
                  className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md shrink-0 disabled:bg-indigo-400 flex items-center gap-2"
                >
                  {isMagicLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Auto-Sync Brand"}
                </button>
              </div>
            </form>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div className="bg-white/70 backdrop-blur-md border border-slate-200/60 rounded-2xl p-5 md:p-6 shadow-sm flex flex-col gap-5 md:gap-6">
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">AI Co-Pilot Identifier</label>
                  <input type="text" value={aiName} onChange={(e) => setAiName(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-medium focus:border-indigo-500 transition-colors w-full"/>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Brand Theme Hex</label>
                  <div className="flex gap-3">
                    <input type="color" value={hexColor} onChange={(e) => setHexColor(e.target.value)} className="w-11 h-11 border rounded-xl cursor-pointer shrink-0"/>
                    <input type="text" value={hexColor} onChange={(e) => setHexColor(e.target.value)} className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-mono focus:border-indigo-500 uppercase"/>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Launcher Boundary Shape</label>
                  <div className="flex gap-3">
                    <button onClick={() => setLauncherShape("50%")} className={`flex-1 py-3 text-xs font-semibold rounded-xl border transition-all ${launcherShape === "50%" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}>True Circle</button>
                    <button onClick={() => setLauncherShape("14px")} className={`flex-1 py-3 text-xs font-semibold rounded-xl border transition-all ${launcherShape === "14px" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}>Bespoke Squircle</button>
                  </div>
                </div>
                
                <button onClick={handleCommitSettings} disabled={isSaving} className="w-full bg-slate-900 text-white py-3 rounded-xl text-xs font-semibold hover:bg-slate-800 transition-all shadow-md mt-2">
                  {isSaving ? "Syncing..." : "Commit Appearance Updates"}
                </button>
              </div>

              <div className="hidden sm:flex bg-slate-900 text-white rounded-3xl p-8 shadow-xl min-h-[440px] flex-col justify-between relative overflow-hidden" style={{ fontFamily: fontFamily }}>
                <div className="absolute top-[-20%] left-[-20%] w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <div className="w-8 h-8 rounded-xl font-bold flex items-center justify-center text-xs shadow-md transition-all duration-500" style={{ backgroundColor: hexColor, borderRadius: launcherShape }}>
                    {aiName[0] || 'N'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-wide">{aiName} Co-Pilot</h4>
                    <p className="text-[10px] text-slate-400 capitalize">{personaTone} Mode</p>
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-3 justify-center py-6">
                  <div className="bg-white/10 max-w-[85%] rounded-2xl rounded-tl-sm p-3.5 text-xs text-slate-200 leading-relaxed">
                    Hello! I am your production agent <span className="font-bold text-white">{aiName}</span>.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3 & 4 (Embed & Insights) */}
        {activeTab === "embed" && (
           <div className="flex flex-col gap-6 md:gap-8">
             <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Embed Snippet</h1>
             <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl border border-slate-800">
              <div className="bg-slate-950 px-4 md:px-6 py-3 flex justify-between">
                <span className="text-[10px] md:text-[11px] font-mono font-semibold text-slate-500">HTML SCRIPT</span>
                <button onClick={handleCopy} className="text-slate-400 hover:text-white text-xs font-semibold flex items-center gap-1">
                  {copied ? <><Check className="w-3.5 h-3.5 text-emerald-400" /> Copied</> : <><Copy className="w-3.5 h-3.5" /> Copy Code</>}
                </button>
              </div>
              <pre className="p-4 md:p-6 overflow-x-auto text-[10px] md:text-xs font-mono text-indigo-200/90 bg-slate-900/40">
                <code>{embedCode}</code>
              </pre>
            </div>
           </div>
        )}

        {activeTab === "insights" && (
           <div className="flex flex-col gap-6 md:gap-8">
             <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Analytics</h1>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div className="bg-white/70 border border-slate-200/60 rounded-2xl p-5 shadow-sm flex flex-col gap-1">
                 <span className="text-[10px] md:text-xs font-bold text-slate-400 tracking-wider uppercase">Conversations</span>
                 <span className="text-3xl md:text-4xl font-semibold text-slate-900">1,482</span>
               </div>
               <div className="bg-white/70 border border-slate-200/60 rounded-2xl p-5 shadow-sm flex flex-col gap-1">
                 <span className="text-[10px] md:text-xs font-bold text-slate-400 tracking-wider uppercase">Blindspots</span>
                 <span className="text-3xl md:text-4xl font-semibold text-slate-900">3 Nodes</span>
               </div>
             </div>
           </div>
        )}
      </main>
    </div>
  );
}