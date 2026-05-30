"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import { Check, Minus, Sparkles, Sliders, ShieldCheck, Zap, HelpCircle, ArrowRight, Upload, MessageSquare } from "lucide-react";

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

  // Smooth scroll handler for nav items
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#fafafa] text-slate-900 font-sans selection:bg-blue-100 overflow-x-hidden">
      
      {/* LIQUID GLASS AMBIENT BLOBS */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-blue-200/40 to-indigo-200/30 blur-[120px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute top-[40%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-purple-100/50 to-rose-100/40 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[10%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-tr from-emerald-100/40 to-cyan-100/30 blur-[100px] pointer-events-none" />

      {/* STICKY GLASS HEADER */}
      <header className="sticky top-0 z-50 w-full border-b border-white/40 bg-white/40 backdrop-blur-xl">
        <div className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500 fill-indigo-100" />
            Navi.
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-500">
            <a href="#features" onClick={(e) => handleScroll(e, "features")} className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#customizer" onClick={(e) => handleScroll(e, "customizer")} className="hover:text-slate-900 transition-colors">Live Demo</a>
            <a href="#pricing" onClick={(e) => handleScroll(e, "pricing")} className="hover:text-slate-900 transition-colors">Pricing</a>
            <a href="#matrix" onClick={(e) => handleScroll(e, "matrix")} className="hover:text-slate-900 transition-colors">Compare Tiers</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Sign In
            </Link>
            <Link href="/login" className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-slate-800 transition-all shadow-sm shadow-slate-950/10">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <main className="relative max-w-7xl mx-auto px-8 pt-24 pb-16 text-center flex flex-col items-center gap-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-white/80 text-indigo-600 text-xs font-semibold uppercase tracking-wider shadow-sm">
          <Zap className="w-3.5 h-3.5 fill-indigo-100" /> Next-Gen White-Label AI Agent
        </div>
        
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-slate-900 max-w-4xl leading-[1.08] mt-2">
          The AI co-pilot that matches your brand <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">flawlessly.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-500 font-normal max-w-2xl leading-relaxed mt-2">
          Stop utilizing detached chatbots. Embed an elite liquid-glass agent that ingests internal documentation, adapts natively to your visual identity, and guides users fluidly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4 z-10">
          <Link href="/login" className="bg-slate-900 text-white px-8 py-3.5 rounded-full font-medium hover:bg-slate-800 transition-all shadow-lg shadow-slate-950/20 flex items-center gap-2 group">
            Build Your Agent <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="#customizer" onClick={(e) => handleScroll(e, "customizer")} className="bg-white/60 backdrop-blur-md text-slate-900 px-8 py-3.5 rounded-full font-medium border border-white/80 hover:bg-white/90 transition-all shadow-sm">
            Try Live Customizer
          </a>
        </div>
      </main>

      {/* HERO CANVAS: THE LIVE CUSTOMIZER DOCK */}
      <section id="customizer" className="max-w-7xl mx-auto px-8 pb-32 pt-8">
        <div className="w-full bg-white/45 backdrop-blur-2xl border border-white/60 rounded-[2.5rem] shadow-2xl shadow-slate-200/80 p-8 md:p-12 grid lg:grid-cols-12 gap-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl pointer-events-none" />
          
          {/* Left Controls (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col gap-8 justify-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Interactive Visual Engine</h2>
              <p className="text-slate-500 mt-1.5 text-sm">Experience real-time white-labeling. Adjust the parameters below and see how the floating container adapts.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Color Picker with Manual Hex Entry */}
              <div className="flex flex-col gap-3">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span> Brand Theme Color
                </label>
                <div className="flex items-center gap-3">
                  <input 
                    type="color" 
                    value={activeColor} 
                    onChange={(e) => setActiveColor(e.target.value)}
                    className="w-12 h-12 rounded-xl border border-white shadow-sm cursor-pointer bg-transparent"
                  />
                  <input 
                    type="text" 
                    value={activeColor} 
                    onChange={(e) => setActiveColor(e.target.value)}
                    placeholder="#111827" 
                    className="flex-1 bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl px-3 py-2 text-sm font-mono focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              {/* Launcher Shape */}
              <div className="flex flex-col gap-3">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span> Launcher Shape
                </label>
                <div className="flex gap-2 p-1 bg-slate-100/80 backdrop-blur-sm rounded-xl border border-slate-200/40">
                  <button 
                    onClick={() => setActiveShape("50%")}
                    className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${activeShape === "50%" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
                  >
                    Circular
                  </button>
                  <button 
                    onClick={() => setActiveShape("16px")}
                    className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${activeShape === "16px" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
                  >
                    Squircle
                  </button>
                </div>
              </div>

              {/* Typography Suite */}
              <div className="flex flex-col gap-3">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-pink-500"></span> Typography System
                </label>
                <select 
                  value={activeFont}
                  onChange={(e) => setActiveFont(e.target.value)}
                  className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl px-3 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  <option value="Inter, sans-serif">Modern Sans (Inter)</option>
                  <option value="ui-serif, Georgia, serif">Editorial Serif (Georgia)</option>
                  <option value="'Courier New', monospace">Technical Mono (Courier)</option>
                </select>
              </div>

              {/* Personality Dropdown */}
              <div className="flex flex-col gap-3">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Brand Persona & Tone
                </label>
                <select 
                  value={activeTone}
                  onChange={(e) => setActiveTone(e.target.value)}
                  className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl px-3 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  <option value="concierge">The Concierge (Formal & Elite)</option>
                  <option value="friend">The Best Friend (Casual & Emojis)</option>
                  <option value="expert">The Expert (Data-Driven)</option>
                  <option value="custom">Custom Prompt Override...</option>
                </select>
              </div>
            </div>

            {/* Custom Override Textarea Condition */}
            {activeTone === "custom" && (
              <div className="flex flex-col gap-2 animate-fadeIn">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">System Prompt Instructions</span>
                <textarea 
                  placeholder="e.g., 'Speak like a luxury real estate broker. Prioritize structured schedules, address clients with absolute poise, and seamlessly highlight active listings...'"
                  className="w-full bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-indigo-500"
                  rows={2}
                />
              </div>
            )}

            <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between gap-4">
              <div className="text-xs text-slate-400 max-w-xs">Permanent structural sync requires a business profile connection.</div>
              <Link
                href="/login"
                className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-800 transition-all shadow-md shrink-0"
              >
                Save Profile
              </Link>
            </div>
          </div>

          {/* Right Side Mockup Container (5 Columns) */}
          <div className="lg:col-span-5 bg-white/50 border border-white rounded-3xl p-6 flex flex-col items-center justify-center min-h-[350px] shadow-inner relative">
            <div className="text-center flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-500 shadow-sm border border-indigo-100">
                <Sliders className="w-5 h-5" />
              </div>
              <h4 className="font-semibold text-slate-800 text-sm">Visual Integration Container</h4>
              <p className="text-xs text-slate-400 max-w-[220px]">Look down at the bottom right corner of your browser window to watch the live widget mutate frame-by-frame.</p>
            </div>
          </div>
        </div>
      </section>

      {/* THE CORE PILLAR GRID (BENTO BOX FEATURES) */}
      <section id="features" className="max-w-7xl mx-auto px-8 py-24 border-t border-slate-200/50">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-semibold tracking-tight">Engineered to maximize conversions.</h2>
          <p className="text-slate-500 mt-3 text-base">We don&apos;t build isolated chat modules. We build contextual conversion machines tailored to complex organizational data layouts.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Bento Box 1: Knowledge Base */}
          <div className="bg-white/50 backdrop-blur-md border border-white/80 rounded-3xl p-8 shadow-sm flex flex-col gap-6 md:col-span-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center border border-blue-100 shadow-sm">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">The Ingestion Engine</h3>
              <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">
                Upload dense product manuals, private company procedures, PDFs, or spreadsheet arrays. Our background vector pipeline shards, normalizes, and injects data frames directly into a multi-layered pgvector architecture instantly.
              </p>
            </div>
          </div>

          {/* Bento Box 2: Slack Human Handoff */}
          <div className="bg-white/50 backdrop-blur-md border border-white/80 rounded-3xl p-8 shadow-sm flex flex-col gap-6">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center border border-orange-100 shadow-sm">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Autonomous Human Handoff</h3>
              <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">
                When specific conversion triggers align or frustration thresholds breach, Navi seamlessly signals Slack/Teams arrays, shifting control back to your live sales representatives.
              </p>
            </div>
          </div>

          {/* Bento Box 3: VIP Memory */}
          <div className="bg-white/50 backdrop-blur-md border border-white/80 rounded-3xl p-8 shadow-sm flex flex-col gap-6">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center border border-purple-100 shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">VIP State Memory</h3>
              <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">
                Recognize authenticated client profiles natively. Greet regular users with custom context frames, access localized shopping states, and address abandoned workflows elegantly.
              </p>
            </div>
          </div>

          {/* Bento Box 4: Knowledge Gap Analytics */}
          <div className="bg-white/50 backdrop-blur-md border border-white/80 rounded-3xl p-8 shadow-sm flex flex-col gap-6 md:col-span-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center border border-emerald-100 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Knowledge Gap Analytics</h3>
              <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">
                Discover exactly what your prospective users are hunting for. Our backend compiles structural queries into clear operational intelligence charts, spotlighting specific product, pricing, or instructional documents you should compose next.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING PLANS */}
      <section id="pricing" className="max-w-7xl mx-auto px-8 py-24 border-t border-slate-200/50 relative">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-semibold tracking-tight">Simple, predictable B2B scaling.</h2>
          <p className="text-slate-500 mt-3 text-base">Select the infrastructure tier aligned with your current interaction volume.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {/* Starter Plan */}
          <div className="p-8 rounded-[2rem] border border-white/80 bg-white/50 backdrop-blur-md shadow-sm flex flex-col gap-6 relative">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Starter / Hobby</h3>
              <p className="text-4xl font-bold mt-4 tracking-tight">$49<span className="text-sm text-slate-400 font-medium"> / mo</span></p>
              <p className="text-slate-500 text-xs mt-2 leading-relaxed">Perfect for micro-SaaS deployment and foundational testing infrastructure.</p>
            </div>
            <div className="h-[1px] bg-slate-200/60 w-full" />
            <ul className="text-xs text-slate-600 flex flex-col gap-3 flex-1">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> 1 Website Automated Crawl</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Up to 5 Active Document Uploads</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> 5 Custom Google Fonts</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> 4 Color Presets</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Subtle Navi Watermark Label</li>
            </ul>
            <Link href="/login" className="w-full text-center bg-white border border-slate-200 text-slate-800 py-2.5 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-all shadow-sm">
              Deploy Starter
            </Link>
          </div>

          {/* Pro Plan (Highlighted Moneymaker) */}
          <div className="p-8 rounded-[2rem] border-2 border-indigo-500 bg-white shadow-xl shadow-indigo-500/5 flex flex-col gap-6 relative transform md:-translate-y-4">
            <div className="absolute top-4 right-4 bg-indigo-500 text-white font-bold tracking-wider text-[9px] uppercase px-2 py-1 rounded-full">
              Most Popular
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Pro / Growth</h3>
              <p className="text-4xl font-bold mt-4 tracking-tight text-slate-900">$129<span className="text-sm text-slate-400 font-medium"> / mo</span></p>
              <p className="text-slate-500 text-xs mt-2 leading-relaxed">The ultimate white-label baseline package engineered for expanding companies.</p>
            </div>
            <div className="h-[1px] bg-slate-200/60 w-full" />
            <ul className="text-xs text-slate-600 flex flex-col gap-3 flex-1">
              <li className="flex items-center gap-2 font-medium text-slate-900"><Check className="w-4 h-4 text-indigo-500" /> Continuous Website Rescan Engine</li>
              <li className="flex items-center gap-2 font-medium text-slate-900"><Check className="w-4 h-4 text-indigo-500" /> Up to 25 Active Document Uploads</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Full Hex Spectrum & Gradient Fills</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Top 50 Fonts + Custom OTF Uploads</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Custom Logo & Head Avatar Setup</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Page-Specific Contextual Greetings</li>
              <li className="flex items-center gap-2 font-medium text-indigo-500"><Check className="w-4 h-4 text-indigo-500" /> 100% White-Labeled (No Watermark)</li>
            </ul>
            <Link href="/login" className="w-full text-center bg-indigo-600 text-white py-2.5 rounded-xl text-xs font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-500/20">
              Deploy Premium Pro
            </Link>
          </div>

          {/* Enterprise Plan */}
          <div className="p-8 rounded-[2rem] border border-white/80 bg-white/50 backdrop-blur-md shadow-sm flex flex-col gap-6 relative">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Enterprise Scale</h3>
              <p className="text-4xl font-bold mt-4 tracking-tight">$299<span className="text-sm text-slate-400 font-medium"> / mo</span></p>
              <p className="text-slate-500 text-xs mt-2 leading-relaxed">Engineered exclusively for high-traffic networks, agencies, and custom architectures.</p>
            </div>
            <div className="h-[1px] bg-slate-200/60 w-full" />
            <ul className="text-xs text-slate-600 flex flex-col gap-3 flex-1">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Real-Time Webhook Synchronization</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Unlimited Document Ingestion Array</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Unlimited Interactive Triggers & Hooks</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Multi-Widget A/B Conversion Engine</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Dedicated Enterprise LLM Isolation Row</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Custom API Data Payload Pipes</li>
            </ul>
            <Link href="/login" className="w-full text-center bg-white border border-slate-200 text-slate-800 py-2.5 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-all shadow-sm">
              Contact Infrastructure Team
            </Link>
          </div>
        </div>
      </section>

      {/* THE COMPREHENSIVE ULTIMATE MATRIX TABLE */}
      <section id="matrix" className="max-w-6xl mx-auto px-8 py-24 border-t border-slate-200/50">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h3 className="text-3xl font-semibold tracking-tight text-slate-900">The Ultimate Feature Matrix</h3>
          <p className="text-slate-500 text-sm mt-2">Compare localized structural configurations down to individual system mechanics.</p>
        </div>

        {/* Liquid Glass Table Sheet Container */}
        <div className="w-full bg-white/40 backdrop-blur-md border border-white/70 rounded-3xl shadow-xl overflow-hidden">
          <table className="w-full text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-slate-200/60 bg-white/60 sticky top-14 backdrop-blur-xl z-20">
                <th className="p-5 text-sm font-semibold text-slate-800 w-[34%]">Structural Mechanics</th>
                <th className="p-5 text-sm font-semibold text-slate-500 w-[22%] text-center">Starter ($49)</th>
                <th className="p-5 text-sm font-semibold text-indigo-600 w-[22%] text-center bg-indigo-50/20 border-x border-slate-200/30">Pro ($129)</th>
                <th className="p-5 text-sm font-semibold text-slate-500 w-[22%] text-center">Enterprise ($299)</th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-slate-200/40 text-xs text-slate-600">
              {/* Category 1: AI Knowledge Architecture */}
              <tr className="bg-slate-50/50 font-semibold text-slate-800 tracking-wider uppercase text-[10px]">
                <td colSpan={4} className="p-4 pl-5">Core AI & Knowledge Architecture</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Website Automated Crawls</td>
                <td className="p-4 text-center">1 Site / Month</td>
                <td className="p-4 text-center bg-indigo-50/10 font-medium text-slate-900 border-x border-slate-200/30">Continuous Rescan</td>
                <td className="p-4 text-center">Real-time Webhooks</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Document Vector Ingestion</td>
                <td className="p-4 text-center">Up to 5 files</td>
                <td className="p-4 text-center bg-indigo-50/10 font-medium text-slate-900 border-x border-slate-200/30">Up to 25 files</td>
                <td className="p-4 text-center">Unlimited Array</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Supported File Encodings</td>
                <td className="p-4 text-center">`.txt`, `.md`</td>
                <td className="p-4 text-center bg-indigo-50/10 border-x border-slate-200/30">+ `.pdf`, `.docx`</td>
                <td className="p-4 text-center">Custom Encoders / API</td>
              </tr>

              {/* Category 2: White Label Customization */}
              <tr className="bg-slate-50/50 font-semibold text-slate-800 tracking-wider uppercase text-[10px]">
                <td colSpan={4} className="p-4 pl-5">Customization Engine</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Brand Color Engine</td>
                <td className="p-4 text-center">4 Static Presets</td>
                <td className="p-4 text-center bg-indigo-50/10 font-medium text-slate-900 border-x border-slate-200/30">Full Hex / Gradients</td>
                <td className="p-4 text-center">Full Hex / Gradients</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Typography Suite</td>
                <td className="p-4 text-center">5 Google Fonts</td>
                <td className="p-4 text-center bg-indigo-50/10 font-medium text-slate-900 border-x border-slate-200/30">Top 50 + Custom Upload</td>
                <td className="p-4 text-center">Top 50 + Custom Upload</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Widget Anchor Placement</td>
                <td className="p-4 text-center">Fixed Bottom-Right</td>
                <td className="p-4 text-center bg-indigo-50/10 border-x border-slate-200/30">Toggle Right/Left</td>
                <td className="p-4 text-center">Custom Pixel Offsets</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Identity Branding Clear</td>
                <td className="p-4 text-center text-slate-400">Navi Watermark Label</td>
                <td className="p-4 text-center bg-indigo-50/10 border-x border-slate-200/30 font-semibold text-indigo-600 flex items-center justify-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Fully Clear
                </td>
                <td className="p-4 text-center font-semibold text-slate-800">Fully Clear</td>
              </tr>

              {/* Category 3: Conversational Mechanics */}
              <tr className="bg-slate-50/50 font-semibold text-slate-800 tracking-wider uppercase text-[10px]">
                <td colSpan={4} className="p-4 pl-5">Conversational Mechanics</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">AI Personality Wrapper</td>
                <td className="p-4 text-center">3 Preset Options</td>
                <td className="p-4 text-center bg-indigo-50/10 border-x border-slate-200/30">Custom Instructions</td>
                <td className="p-4 text-center">Custom Instructions</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Contextual Greetings</td>
                <td className="p-4 text-center text-slate-400">Static Universal Msg</td>
                <td className="p-4 text-center bg-indigo-50/10 font-medium text-slate-900 border-x border-slate-200/30">Page-Specific Targets</td>
                <td className="p-4 text-center">Page-Specific Targets</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Proactive Hooks & Open Triggers</td>
                <td className="p-4 text-center"><Minus className="w-3.5 h-3.5 mx-auto text-slate-300" /></td>
                <td className="p-4 text-center bg-indigo-50/10 border-x border-slate-200/30">1 Active Rule Set</td>
                <td className="p-4 text-center">Unlimited Conditional Pipes</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Lead Capture Fallback Action</td>
                <td className="p-4 text-center">Standard Error/Apology</td>
                <td className="p-4 text-center bg-indigo-50/10 font-medium text-slate-900 border-x border-slate-200/30">Automated Lead Card</td>
                <td className="p-4 text-center">Multi-channel Form Routes</td>
              </tr>

              {/* Category 4: Enterprise Analytics & Scaling */}
              <tr className="bg-slate-50/50 font-semibold text-slate-800 tracking-wider uppercase text-[10px]">
                <td colSpan={4} className="p-4 pl-5">Enterprise & Conversions</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Rich Media & Booking Cards</td>
                <td className="p-4 text-center"><Minus className="w-3.5 h-3.5 mx-auto text-slate-300" /></td>
                <td className="p-4 text-center bg-indigo-50/10 border-x border-slate-200/30">Standard UI Cards</td>
                <td className="p-4 text-center">Dynamic Product Sync</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Human Handoff Linkages</td>
                <td className="p-4 text-center"><Minus className="w-3.5 h-3.5 mx-auto text-slate-300" /></td>
                <td className="p-4 text-center bg-indigo-50/10 font-medium text-indigo-600 border-x border-slate-200/30">Slack & Teams Pings</td>
                <td className="p-4 text-center">Custom API Webhooks</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Knowledge Gap Insights</td>
                <td className="p-4 text-center text-slate-400">Raw Chat Feed</td>
                <td className="p-4 text-center bg-indigo-50/10 border-x border-slate-200/30">Weekly Summary Digests</td>
                <td className="p-4 text-center font-medium text-slate-900">AI Prompt Matrix Mapping</td>
              </tr>
              <tr>
                <td className="p-4 pl-5 font-medium text-slate-900">Multi-Widget A/B Splitting</td>
                <td className="p-4 text-center"><Minus className="w-3.5 h-3.5 mx-auto text-slate-300" /></td>
                <td className="p-4 text-center bg-indigo-50/10 border-x border-slate-200/30"><Minus className="w-3.5 h-3.5 mx-auto text-slate-300" /></td>
                <td className="p-4 text-center font-medium text-emerald-600">Fully Supported</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* MINIMAL FOOTER */}
      <footer className="border-t border-slate-200/60 bg-white/20 px-8 py-12 text-center text-xs text-slate-400 max-w-7xl mx-auto">
        <p>&copy; 2026 Navi Technologies Inc. All core vector models, script layers, and customization modules securely managed.</p>
      </footer>

      {/* LAZY INJECT THE LIVE WIDGET SCRIPT */}
      <Script 
        src="/navi-widget.js" 
        data-business-id="YOUR_TEST_BUSINESS_ID" 
        strategy="lazyOnload" 
      />
    </div>
  );
}