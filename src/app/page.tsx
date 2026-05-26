import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageCircle, Sparkles, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <MessageCircle className="h-6 w-6 text-blue-600" />
            Navi
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost">Sign in</Button>
            </Link>
            <Link href="/login">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-6 py-24 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm text-blue-700">
            <Sparkles className="h-4 w-4" />
            AI chat widget for websites
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Your website&apos;s
            <br />
            <span className="text-blue-600">AI tour guide</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Navi learns from your website content and answers visitor questions like a
            smart guide — embedded in minutes, powered only by your site.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/login">
              <Button size="lg" className="min-w-[180px]">
                Get Started — Free
              </Button>
            </Link>
          </div>
        </section>

        <section className="border-t border-slate-100 bg-white py-20">
          <div className="mx-auto grid max-w-5xl gap-8 px-6 sm:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "Auto-crawl your site",
                desc: "Paste your URL. Navi extracts and indexes all your pages automatically.",
              },
              {
                icon: MessageCircle,
                title: "Embed in one line",
                desc: "Copy a script tag. Visitors get a beautiful chat bubble on your site.",
              },
              {
                icon: Sparkles,
                title: "Answers from your content",
                desc: "AI responds using only your website — no hallucinations about your business.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-100 p-6 shadow-sm"
              >
                <item.icon className="mb-4 h-8 w-8 text-blue-600" />
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Navi
      </footer>
    </div>
  );
}
