import { Terminal, Code, Zap } from "lucide-react";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 p-8 md:p-16 font-sans">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* HEADER */}
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
            <Terminal className="w-5 h-5" /> Developer Documentation
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight">Navi AI Integration Guide</h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            Everything you need to inject the Navi AI support widget into any web application. Designed for seamless use with AI code generators like Lovable, Cursor, and v0.
          </p>
        </header>

        {/* QUICK START HTML SECTION */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-amber-400" /> 1. Standard HTML Injection
          </h2>
          <p className="text-sm text-slate-400 mb-4">
            For standard HTML, Webflow, or Squarespace sites, paste this snippet right before the closing <code>&lt;/body&gt;</code> tag.
          </p>
          <div className="bg-black/60 rounded-xl p-4 overflow-x-auto border border-slate-700/50">
            <pre className="text-emerald-400 text-sm font-mono break-all">
              {`\n<script src="https://your-vercel-domain.com/widget.js" data-business-id="YOUR_BUSINESS_ID" defer></script>`}
            </pre>
          </div>
        </section>

        {/* NEXT.JS / REACT SECTION */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2 mb-4">
            <Code className="w-5 h-5 text-blue-400" /> 2. React / Next.js Integration
          </h2>
          <p className="text-sm text-slate-400 mb-4">
            If you are building an app with Next.js, use the native <code>next/script</code> component in your root layout file.
          </p>
          <div className="bg-black/60 rounded-xl p-4 overflow-x-auto border border-slate-700/50">
            <pre className="text-sky-300 text-sm font-mono">
{`import Script from "next/script";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* Inject Navi AI */}
        <Script 
          src="https://navi-one-phi.vercel.app/widget.js" 
          data-business-id="YOUR_BUSINESS_ID" 
          strategy="lazyOnload" 
        />
      </body>
    </html>
  );
}`}
            </pre>
          </div>
        </section>

        {/* API PARAMETERS TABLE */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
          <h2 className="text-xl font-semibold text-white mb-6">Configuration Parameters</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="pb-3 font-medium px-4">Attribute</th>
                  <th className="pb-3 font-medium px-4">Type</th>
                  <th className="pb-3 font-medium px-4">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                <tr className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-4 text-indigo-300 font-mono">data-business-id</td>
                  <td className="py-4 px-4 text-slate-300">String (UUID)</td>
                  <td className="py-4 px-4 text-slate-400"><strong>Required.</strong> The unique database identifier mapped to the user's configuration.</td>
                </tr>
                <tr className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-4 text-indigo-300 font-mono">defer</td>
                  <td className="py-4 px-4 text-slate-300">Boolean</td>
                  <td className="py-4 px-4 text-slate-400"><strong>Required.</strong> Ensures the widget script loads asynchronously without blocking the main site.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </div>
  );
}