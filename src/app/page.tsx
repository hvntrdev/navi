"use client";

import { useState, useEffect } from "react";
import Script from "next/script";

export default function LandingPage() {
  // 1. State for our live customizer
  const [activeColor, setActiveColor] = useState("#111827");
  const [activeShape, setActiveShape] = useState("50%"); // 50% = Circle
  const [activeFont, setActiveFont] = useState("Inter, sans-serif");

  // 2. Broadcast changes to the widget instantly
  useEffect(() => {
    window.postMessage(
      {
        type: "NAVI_PREVIEW_UPDATE",
        color: activeColor,
        shape: activeShape,
        font: activeFont,
      },
      "*"
    );
  }, [activeColor, activeShape, activeFont]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      {/* HEADER */}
      <header className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-xl font-bold tracking-tight">Navi.</div>
        <nav className="flex gap-6 text-sm font-medium text-slate-500">
          <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
          <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Docs</a>
        </nav>
        <button className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-slate-800 transition-all shadow-sm">
          Get Started
        </button>
      </header>

      {/* HERO SECTION - SPLIT LAYOUT */}
      <main className="max-w-7xl mx-auto px-8 pt-20 pb-32 grid md:grid-cols-2 gap-16 items-center">
        {/* Left Side: Value Prop */}
        <div className="flex flex-col gap-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold uppercase tracking-wider w-fit">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Live Customizer
          </div>
          
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1]">
            The co-pilot that fits your brand <span className="text-slate-400">perfectly.</span>
          </h1>
          
          <p className="text-lg text-slate-500 leading-relaxed max-w-md">
            Stop answering questions. Start guiding your users. Navi is the embeddable, liquid-glass AI co-pilot that physically navigates visitors to the exact page they need.
          </p>

          <div className="flex gap-4 pt-4">
            <button className="bg-slate-900 text-white px-6 py-3 rounded-full font-medium hover:scale-105 transition-transform shadow-lg shadow-slate-900/20">
              Build Your Co-Pilot
            </button>
            <button className="bg-white text-slate-900 px-6 py-3 rounded-full font-medium border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all shadow-sm">
              Read Docs
            </button>
          </div>
        </div>

        {/* Right Side: The Dashboard Interface (Glassmorphism) */}
        <div className="relative w-full md:h-[650px] bg-white/70 backdrop-blur-2xl border border-slate-200/60 rounded-[2rem] shadow-2xl shadow-slate-200/50 p-8 flex flex-col gap-8 overflow-y-auto">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-semibold text-lg">Customize Your Widget</h3>
            <p className="text-sm text-slate-500">Changes reflect instantly on your screen.</p>
          </div>

          {/* Color Picker */}
          <div className="flex flex-col gap-3">
            <label className="text-sm font-medium text-slate-700">Theme Color</label>
            <div className="flex gap-3">
              {[
                { name: "Charcoal", hex: "#111827" },
                { name: "Emerald", hex: "#10b981" },
                { name: "Azure", hex: "#3b82f6" },
                { name: "Rose", hex: "#f43f5e" },
              ].map((c) => (
                <button
                  key={c.name}
                  onClick={() => setActiveColor(c.hex)}
                  className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${
                    activeColor === c.hex ? "border-slate-900 scale-110" : "border-transparent"
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Shape Picker */}
          <div className="flex flex-col gap-3">
            <label className="text-sm font-medium text-slate-700">Launcher Shape</label>
            <div className="flex gap-3">
              <button 
                onClick={() => setActiveShape("50%")}
                className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${activeShape === "50%" ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
              >
                Circle
              </button>
              <button 
                onClick={() => setActiveShape("16px")}
                className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${activeShape === "16px" ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
              >
                Squircle
              </button>
            </div>
          </div>

          {/* Font Picker */}
          <div className="flex flex-col gap-3">
            <label className="text-sm font-medium text-slate-700">Typography</label>
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => setActiveFont("Inter, sans-serif")}
                className={`text-left px-4 py-3 rounded-xl border transition-all ${activeFont === "Inter, sans-serif" ? "border-slate-900 bg-slate-50" : "border-slate-100 bg-white hover:border-slate-300"} font-sans`}
              >
                Modern Sans (Inter)
              </button>
              <button 
                onClick={() => setActiveFont("ui-serif, Georgia, serif")}
                className={`text-left px-4 py-3 rounded-xl border transition-all ${activeFont === "ui-serif, Georgia, serif" ? "border-slate-900 bg-slate-50" : "border-slate-100 bg-white hover:border-slate-300"} font-serif`}
              >
                Editorial Serif (Georgia)
              </button>
            </div>
          </div>

          {/* SAVE BUTTON SECTION */}
          <div className="pt-4 border-t border-slate-100 mt-auto">
            <button
              onClick={async () => {
                try {
                  const response = await fetch("/api/save-config", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      business_id: "563b505b-d43d-4408-9dc0-e53ad240229a", // IMPORTANT: Put your Supabase UUID here!
                      theme_color: activeColor,
                      widget_shape: activeShape,
                      font_family: activeFont,
                    }),
                  });
                  if (response.ok) {
                    alert("Design settings permanently saved to database!");
                  } else {
                    alert("Failed to save settings.");
                  }
                } catch (err) {
                  console.error(err);
                  alert("An error occurred while saving.");
                }
              }}
              className="w-full bg-slate-900 text-white text-center py-3 rounded-xl font-medium hover:bg-slate-800 transition-all shadow-md hover:shadow-lg"
            >
              Save Configuration
            </button>
          </div>
        </div>
      </main>

      {/* FAKE PRICING SECTION (For the widget to scroll to!) */}
      <section id="pricing" className="max-w-7xl mx-auto px-8 py-32 border-t border-slate-100">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Simple, transparent pricing.</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="p-8 rounded-3xl border border-slate-200 bg-white shadow-sm">
            <h3 className="text-xl font-semibold">Starter</h3>
            <p className="text-4xl font-bold mt-4">$0 <span className="text-lg text-slate-400 font-medium">/mo</span></p>
            <p className="text-slate-500 mt-2">Perfect for testing the waters.</p>
          </div>
          <div className="p-8 rounded-3xl border border-slate-900 bg-slate-900 text-white shadow-xl shadow-slate-900/10 transform md:-translate-y-4">
            <h3 className="text-xl font-semibold">Pro</h3>
            <p className="text-4xl font-bold mt-4">$29 <span className="text-lg text-slate-400 font-medium">/mo</span></p>
            <p className="text-slate-300 mt-2">Remove branding and unlock custom styles.</p>
          </div>
        </div>
      </section>

      {/* INJECT THE WIDGET DIRECTLY ON THE PAGE */}
      <Script 
        src="/navi-widget.js" 
        data-business-id="563b505b-d43d-4408-9dc0-e53ad240229a" // IMPORTANT: Put your Supabase UUID here too!
        strategy="lazyOnload" 
      />
    </div>
  );
}
