"use client";

import Link from "next/link";
import { Sparkles, Mail, Lock, ArrowRight, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

// Initialize the Supabase client for the frontend
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false); // Toggle between Login and Register
  
  // Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    try {
      if (isSignUp) {
        // 1. Create a brand new user in Supabase
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        alert("Account created successfully! You can now log in.");
        setIsSignUp(false); // Switch back to login view
      } else {
        // 2. Authenticate an existing user
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        
        // 3. If successful, push them to the secure dashboard
        router.push("/dashboard");
      }
    } catch (error: any) {
      console.error("Auth Error:", error);
      setErrorMsg(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans flex items-center justify-center relative overflow-hidden px-6">
      
      {/* AMBIENT BACKGROUND REFRACTION */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-blue-200/40 to-indigo-200/30 blur-[130px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-br from-purple-200/40 to-pink-200/30 blur-[120px] pointer-events-none" />

      {/* LOGIN CARD */}
      <div className="w-full max-w-md relative z-10 animate-fadeIn">
        
        <Link href="/" className="flex items-center justify-center gap-2 mb-8 group w-fit mx-auto">
          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-indigo-500 fill-indigo-100" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Navi.
          </span>
        </Link>

        <div className="bg-white/60 backdrop-blur-2xl border border-white/80 rounded-[2rem] shadow-xl shadow-slate-200/50 p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {isSignUp ? "Deploy your Agent" : "Welcome back"}
            </h1>
            <p className="text-slate-500 text-sm mt-2">
              {isSignUp ? "Create an account to configure your AI." : "Enter your credentials to access your workspaces."}
            </p>
          </div>

          {/* Dynamic Error Message Box */}
          {errorMsg && (
            <div className="mb-6 bg-rose-50 border border-rose-200 text-rose-600 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleAuth} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-slate-400" />
                </div>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@acmecorp.com" 
                  className="w-full bg-white/80 border border-slate-200/80 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-sm placeholder:text-slate-300"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
                {!isSignUp && <Link href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">Forgot?</Link>}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-slate-400" />
                </div>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full bg-white/80 border border-slate-200/80 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-sm placeholder:text-slate-300"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-slate-900 text-white py-3.5 rounded-xl text-sm font-semibold hover:bg-slate-800 transition-all shadow-md mt-2 flex items-center justify-center gap-2 disabled:opacity-70 group"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">Processing <span className="animate-pulse">...</span></span>
              ) : (
                <>
                  {isSignUp ? "Create Enterprise Account" : "Sign In to Workspace"} 
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Toggle between Login and Sign Up */}
          <p className="text-center text-sm text-slate-500 mt-8">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button 
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrorMsg("");
              }} 
              className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors"
            >
              {isSignUp ? "Sign In" : "Deploy your Agent"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}