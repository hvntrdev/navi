"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import { 
  Check, Minus, Sparkles, Sliders, ShieldCheck, Zap, HelpCircle, 
  ArrowRight, Upload, MessageSquare, Briefcase, Code, ShoppingBag 
} from "lucide-react";

export default function LandingPage() {
  // Live customizer preview state
  const [activeColor, setActiveColor] = useState("#111827");
  const [activeShape, setActiveShape] = useState("50%");
  const [activeFont, setActiveFont] = useState("Inter, sans-serif");
  const [activeTone, setActiveTone] = useState("concierge");

  // Broadcast design updates to the floating widget frame
  useEffect(() => {
    window.postMessage(
      {
        type: "NAVI_PREVIEW_UPDATE",
        color: activeColor,
        shape: activeShape,
        font: activeFont,
        tone: activeTone,
      },
      "*"
    );
  }, [activeColor, activeShape, activeFont, activeTone]);

  // Smooth scroll handler with header offset
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80; // Height of the fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  // Instant Magic Presets
  const applyPreset = (preset: 'luxury' | 'saas' | 'ecommerce') => {
    if (preset === 'luxury') {
      setActiveColor('#0f172a'); setActiveShape('16px'); setActiveFont('ui-serif, Georgia, serif'); setActiveTone('concierge');
    } else if (preset === 'saas') {
      setActiveColor('#4f46e5'); setActiveShape('50%'); setActiveFont('Inter, sans-serif'); setActiveTone('expert');
    } else if (preset === 'ecommerce') {
      setActiveColor('#ec4899'); setActiveShape('14px'); setActiveFont('Inter, sans-serif'); setActiveTone('friend');
    }
  };

  return (
    <div className="relative min-h-screen bg-[#fafafa] text-slate-900 font-sans selection:bg-indigo-100 overflow-x-hidden">
      
      {/* LIQUID GLASS AMBIENT BLOBS */}
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tr from-blue-200/40 to-indigo-200/30 blur-[130px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute top-[30%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-purple-100/50 to-rose-100/40 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[10%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-tr from-emerald-100/40 to-cyan-100/30 blur-[100px] pointer-events-none" />

      {/* PINNED GLASS HEADER */}
      <header className="fixed top-0 left-0 right-0 z-[100] border-b border-white/40 bg-white/40 backdrop-blur-xl shadow-sm transition-all duration-300">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500 fill-indigo-100" />
            Navi.
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-semibold text-slate-500">
            <a href="#features" onClick={(e) => handleScroll(e, "features")} className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#customizer" onClick={(e) => handleScroll(e, "customizer")} className="hover:text-slate-900 transition-colors">Live Demo</a>
            <a href="#pricing" onClick={(e) => handleScroll(e, "pricing")} className="hover:text-slate-900 transition-colors">Pricing</a>
            <a href="#matrix" onClick={(e) => handleScroll(e, "matrix")} className="hover:text-slate-900 transition-colors">Compare Tiers</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">
              Sign In
            </Link>
            <Link href="/dashboard" className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-slate-800 transition-all shadow-md shadow-slate-900/10 active:scale-95">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <main className="relative max-w-7xl mx-auto px-6 pt-36 pb-20 text-center flex flex-col items-center gap-6 z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-white/80 text-indigo-600 text-xs font-bold uppercase tracking-wider shadow-sm">
          <Zap className="w-3.5 h-3.5 fill-indigo-100" /> Next-Gen White-Label AI Agent
        </div>
        
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-slate-900 max-w-4xl leading-[1.08] mt-2">
          The AI co-pilot that matches your brand <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">flawlessly.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-500 font-normal max-w-2xl leading-relaxed mt-4">
          Stop utilizing detached chatbots. Embed an elite liquid-glass agent that ingests internal documentation, adapts natively to your visual identity, and guides users fluidly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-6 w-full sm:w-auto">
          <Link href="/dashboard" className="bg-slate-900 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2 group w-full sm:w-auto">
            Build Your Agent <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="#customizer" onClick={(e) => handleScroll(e, "customizer")} className="bg-white/60 backdrop-blur-md text-slate-900 px-8 py-3.5 rounded-full font-semibold border border-white/80 hover:bg-white/90 transition-all shadow-sm flex justify-center w-full sm:w-auto">
            Try Live Customizer
          </a>
        </div>
      </main>

      {/* HERO CANVAS: THE LIVE CUSTOMIZER DOCK */}
      <section id="customizer" className="max-w-7xl mx-auto px-6 pb-24 relative z-10">
        <div className="w-full bg-white/40 backdrop-blur-2xl border border-white/60 rounded-[2.5rem] shadow-2xl shadow-slate-200/60 p-8 md:p-12 grid lg:grid-cols-12 gap-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl pointer-events-none" />
          
          {/* Left Controls */}
          <div className="lg:col-span-7 flex flex-col gap-8 justify-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Interactive Visual Engine</h2>
              <p className="text-slate-500 mt-2 text-sm">Experience real-time white-labeling. Select a preset or adjust the parameters manually.</p>
            </div>

            {/* Magic Presets Array */}
            <div className="flex flex-wrap gap-2">
              <button onClick={() => applyPreset('luxury')} className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition-colors shadow-sm">
                <Briefcase className="w-3.5 h-3.5" /> Luxury Agency
              </button>
              <button onClick={() => applyPreset('saas')} className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-600 border border-indigo-100 text-xs font-semibold rounded-lg hover:bg-indigo-100 transition-colors shadow-sm">
                <Code className="w-3.5 h-3.5" /> Tech SaaS
              </button>
              <button onClick={() => applyPreset('ecommerce')} className="flex items-center gap-2 px-3 py-1.5 bg-pink-50 text-pink-600 border border-pink-100 text-xs font-semibold rounded-lg hover:bg-pink-100 transition-colors shadow-sm">
                <ShoppingBag className="w-3.5 h-3.5" /> E-Commerce
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              {/* Color Picker */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Brand Theme Color</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="color" value={activeColor} onChange={(e) => setActiveColor(e.target.value)}
                    className="w-12 h-12 rounded-xl border border-white shadow-sm cursor-pointer bg-transparent shrink-0"
                  />
                  <input 
                    type="text" value={activeColor} onChange={(e) => setActiveColor(e.target.value)}
                    className="flex-1 bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl px-3 py-2.5 text-sm font-mono focus:outline-none focus:border-indigo-500 transition-colors uppercase"
                  />
                </div>
              </div>

              {/* Launcher Shape */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Launcher Shape</label>
                <div className="flex gap-2 p-1 bg-slate-100/80 backdrop-blur-sm rounded-xl border border-slate-200/40">
                  <button onClick={() => setActiveShape("50%")} className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${activeShape === "50%" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}>Circular</button>
                  <button onClick={() => setActiveShape("16px")} className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${activeShape === "16px" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}>Squircle</button>
                </div>
              </div>

              {/* Typography Suite */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Typography System</label>
                <select value={activeFont} onChange={(e) => setActiveFont(e.target.value)} className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl px-3 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-500 transition-colors">
                  <option value="Inter, sans-serif">Modern Sans (Inter)</option>
                  <option value="ui-serif, Georgia, serif">Editorial Serif (Georgia)</option>
                  <option value="'Courier New', monospace">Technical Mono (Courier)</option>
                </select>
              </div>

              {/* Personality Dropdown */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Brand Persona & Tone</label>
                <select value={activeTone} onChange={(e) => setActiveTone(e.target.value)} className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl px-3 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-500 transition-colors">
                  <option value="concierge">The Concierge (Formal)</option>
                  <option value="friend">The Best Friend (Casual)</option>
                  <option value="expert">The Expert (Technical)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Side Mockup Container */}
          <div className="lg:col-span-5 bg-white/50 border border-white rounded-3xl p-6 flex flex-col items-center justify-center min-h-[300px] shadow-inner relative mt-6 lg:mt-0">
            <div className="text-center flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-500 shadow-sm border border-indigo-100 animate-bounce">
                <Sliders className="w-5 h-5" />
              </div>
              <h4 className="font-semibold text-slate-800 text-sm">Look Bottom Right!</h4>
              <p className="text-xs text-slate-500 max-w-[220px]">The widget on your screen is actively reacting to the data node changes above.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO BOX FEATURES GRID */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-200/50">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-semibold tracking-tight">Engineered to maximize conversions.</h2>
          <p className="text-slate-500 mt-4 text-lg">We don&apos;t build isolated chat modules. We build contextual conversion machines tailored to your organization.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/50 backdrop-blur-md border border-white/80 rounded-3xl p-8 shadow-sm flex flex-col gap-4 md:col-span-2 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center border border-blue-100 shadow-sm">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">The Vector Ingestion Engine</h3>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                Upload dense product manuals, private company procedures, PDFs, or spreadsheet arrays. Our background vector pipeline shards, normalizes, and injects data frames directly into our pgvector architecture.
              </p>
            </div>
          </div>

          <div className="bg-white/50 backdrop-blur-md border border-white/80 rounded-3xl p-8 shadow-sm flex flex-col gap-4 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center border border-orange-100 shadow-sm">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Human Handoff</h3>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                Seamlessly signal Slack or Teams arrays, shifting control back to your live sales representatives instantly.
              </p>
            </div>
          </div>

          <div className="bg-white/50 backdrop-blur-md border border-white/80 rounded-3xl p-8 shadow-sm flex flex-col gap-4 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center border border-purple-100 shadow-sm">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">E-Commerce Brain</h3>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                Live cart awareness. The AI knows what visitors are shopping for and can dynamically generate discount bribes to save abandoned carts.
              </p>
            </div>
          </div>

          <div className="bg-white/50 backdrop-blur-md border border-white/80 rounded-3xl p-8 shadow-sm flex flex-col gap-4 md:col-span-2 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center border border-emerald-100 shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Enterprise Security & PII Redaction</h3>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                Designed for healthcare and finance. The system automatically scrubs Credit Cards, Social Security numbers, and sensitive parameters before storing logs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING PLANS */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-200/50">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-semibold tracking-tight">Predictable B2B scaling.</h2>
          <p className="text-slate-500 mt-4 text-lg">Select the infrastructure tier aligned with your interaction volume.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {/* Starter Plan */}
          <div className="p-8 rounded-[2.5rem] border border-white/80 bg-white/50 backdrop-blur-md shadow-sm flex flex-col relative mt-4 md:mt-8">
            <h3 className="text-lg font-semibold text-slate-800">Starter / Hobby</h3>
            <p className="text-4xl font-bold mt-4 tracking-tight">$49<span className="text-sm text-slate-400 font-medium"> / mo</span></p>
            <p className="text-slate-500 text-xs mt-3 leading-relaxed">Foundational testing infrastructure.</p>
            <div className="h-[1px] bg-slate-200/60 w-full my-6" />
            <ul className="text-sm text-slate-600 flex flex-col gap-4 flex-1">
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500 shrink-0" /> 1 Website Crawl</li>
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500 shrink-0" /> 5 Document Uploads</li>
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500 shrink-0" /> 4 Color Presets</li>
            </ul>
            <Link href="/dashboard" className="w-full text-center bg-white border border-slate-200 text-slate-800 py-3 mt-8 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all shadow-sm">
              Deploy Starter
            </Link>
          </div>

          {/* Pro Plan (Animated Gradient Highlight) */}
          <div className="relative group">
            {/* The Animated Glowing Border */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[2.5rem] blur opacity-40 group-hover:opacity-60 transition duration-500"></div>
            <div className="p-[2px] rounded-[2.5rem] bg-gradient-to-br from-indigo-500 to-purple-600 relative h-full flex flex-col">
              <div className="p-8 rounded-[2.4rem] bg-white h-full flex flex-col relative z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold tracking-wider text-[10px] uppercase px-4 py-1.5 rounded-full shadow-md">
                  Most Popular
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mt-2">Pro / Growth</h3>
                <p className="text-5xl font-bold mt-4 tracking-tight text-slate-900">$129<span className="text-sm text-slate-400 font-medium"> / mo</span></p>
                <p className="text-slate-500 text-xs mt-3 leading-relaxed">The ultimate white-label baseline package.</p>
                <div className="h-[1px] bg-slate-200/60 w-full my-6" />
                <ul className="text-sm text-slate-700 flex flex-col gap-4 flex-1">
                  <li className="flex items-center gap-3 font-semibold text-slate-900"><Check className="w-4 h-4 text-indigo-500 shrink-0" /> Magic Initialization Scraper</li>
                  <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500 shrink-0" /> 25 Document Uploads</li>
                  <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500 shrink-0" /> Omnichannel CRM Sync</li>
                  <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500 shrink-0" /> Exit-Intent Lead Capture</li>
                  <li className="flex items-center gap-3 font-bold text-indigo-600"><Check className="w-4 h-4 text-indigo-600 shrink-0" /> 100% White-Labeled</li>
                </ul>
                <Link href="/dashboard" className="w-full text-center bg-slate-900 text-white py-3 mt-8 rounded-xl text-sm font-semibold hover:bg-slate-800 transition-all shadow-md active:scale-95">
                  Deploy Premium Pro
                </Link>
              </div>
            </div>
          </div>

          {/* Enterprise Plan */}
          <div className="p-8 rounded-[2.5rem] border border-white/80 bg-white/50 backdrop-blur-md shadow-sm flex flex-col relative mt-4 md:mt-8">
            <h3 className="text-lg font-semibold text-slate-800">Enterprise Scale</h3>
            <p className="text-4xl font-bold mt-4 tracking-tight">$299<span className="text-sm text-slate-400 font-medium"> / mo</span></p>
            <p className="text-slate-500 text-xs mt-3 leading-relaxed">For high-traffic networks and custom logic.</p>
            <div className="h-[1px] bg-slate-200/60 w-full my-6" />
            <ul className="text-sm text-slate-600 flex flex-col gap-4 flex-1">
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500 shrink-0" /> Automated PII Redaction</li>
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500 shrink-0" /> Unlimited Documents</li>
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500 shrink-0" /> A/B Conversion Engine</li>
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500 shrink-0" /> Dedicated Enterprise LLM Row</li>
            </ul>
            <Link href="/dashboard" className="w-full text-center bg-white border border-slate-200 text-slate-800 py-3 mt-8 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all shadow-sm">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* ELEVATED FEATURE MATRIX TABLE */}
      <section id="matrix" className="max-w-6xl mx-auto px-6 py-24 border-t border-slate-200/50">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h3 className="text-3xl font-semibold tracking-tight text-slate-900">The Ultimate Matrix</h3>
          <p className="text-slate-500 text-sm mt-3">Compare localized structural configurations down to individual system mechanics.</p>
        </div>

        <div className="w-full bg-white/60 backdrop-blur-xl border border-white/80 rounded-3xl shadow-xl overflow-hidden overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200/60 bg-white/80">
                <th className="p-5 text-sm font-bold text-slate-800 w-[40%]">System Architecture</th>
                <th className="p-5 text-sm font-semibold text-slate-500 w-[20%] text-center">Starter</th>
                <th className="p-5 text-sm font-bold text-indigo-600 w-[20%] text-center bg-indigo-50/30 border-x border-slate-200/50 shadow-inner">Pro ($129)</th>
                <th className="p-5 text-sm font-semibold text-slate-500 w-[20%] text-center">Enterprise</th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              
              {/* Category 1 */}
              <tr className="bg-slate-50/80 font-bold text-slate-400 tracking-wider uppercase text-[10px]">
                <td colSpan={4} className="p-3 pl-6">Core Pipeline & Ingestion</td>
              </tr>
              <tr className="hover:bg-white/90 transition-colors group">
                <td className="p-4 pl-6 font-medium text-slate-900 flex items-center gap-2">
                  Magic Initialization <HelpCircle className="w-3.5 h-3.5 text-slate-300 group-hover:text-indigo-400 transition-colors" />
                </td>
                <td className="p-4 text-center text-slate-400"><Minus className="w-4 h-4 mx-auto opacity-50" /></td>
                <td className="p-4 text-center bg-indigo-50/10 font-bold text-slate-900 border-x border-slate-200/50">Included</td>
                <td className="p-4 text-center font-semibold text-slate-800">Included</td>
              </tr>
              <tr className="hover:bg-white/90 transition-colors">
                <td className="p-4 pl-6 font-medium text-slate-900">Document Vector Storage</td>
                <td className="p-4 text-center">5 Files</td>
                <td className="p-4 text-center bg-indigo-50/10 font-bold text-slate-900 border-x border-slate-200/50">25 Files</td>
                <td className="p-4 text-center font-semibold text-slate-800">Unlimited</td>
              </tr>

              {/* Category 2 */}
              <tr className="bg-slate-50/80 font-bold text-slate-400 tracking-wider uppercase text-[10px]">
                <td colSpan={4} className="p-3 pl-6">Conversational Mechanics</td>
              </tr>
              <tr className="hover:bg-white/90 transition-colors">
                <td className="p-4 pl-6 font-medium text-slate-900">Proactive Exit-Intent Hooks</td>
                <td className="p-4 text-center text-slate-400"><Minus className="w-4 h-4 mx-auto opacity-50" /></td>
                <td className="p-4 text-center bg-indigo-50/10 font-bold text-slate-900 border-x border-slate-200/50">1 Active Rule</td>
                <td className="p-4 text-center font-semibold text-slate-800">Unlimited Pipes</td>
              </tr>
              <tr className="hover:bg-white/90 transition-colors">
                <td className="p-4 pl-6 font-medium text-slate-900">Live Cart Awareness (E-Comm)</td>
                <td className="p-4 text-center text-slate-400"><Minus className="w-4 h-4 mx-auto opacity-50" /></td>
                <td className="p-4 text-center bg-indigo-50/10 font-bold text-indigo-600 border-x border-slate-200/50">Shopify / Woo</td>
                <td className="p-4 text-center font-semibold text-slate-800">Custom API</td>
              </tr>
              <tr className="hover:bg-white/90 transition-colors">
                <td className="p-4 pl-6 font-medium text-slate-900">Identity Branding Clear</td>
                <td className="p-4 text-center text-slate-400 text-xs">Navi Watermark</td>
                <td className="p-4 text-center bg-indigo-50/10 border-x border-slate-200/50 font-bold text-indigo-600 flex items-center justify-center gap-1.5">
                  <Check className="w-4 h-4" /> Fully Clear
                </td>
                <td className="p-4 text-center font-bold text-slate-800">Fully Clear</td>
              </tr>

            </tbody>
          </table>
        </div>
      </section>

      {/* MINIMAL FOOTER */}
      <footer className="border-t border-slate-200/60 bg-white/40 px-6 py-12 text-center text-xs text-slate-400">
        <p>&copy; 2026 Navi Technologies Inc. Liquid Glass Infrastructure Online.</p>
      </footer>

      {/* INJECT WIDGET */}
      <Script src="/navi-widget.js" data-business-id="YOUR_TEST_BUSINESS_ID" strategy="lazyOnload" />
    </div>
  );
}