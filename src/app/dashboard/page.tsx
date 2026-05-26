"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MessageCircle, Plus, LogOut, Copy, Check } from "lucide-react";

interface Business {
  id: string;
  name: string;
  website_url: string;
  crawl_status: string;
  created_at: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "";

  useEffect(() => {
    fetch("/api/businesses")
      .then((r) => r.json())
      .then((data) => {
        setBusinesses(data.businesses ?? []);
        setLoading(false);
      });
  }, []);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
  }

  function getEmbedScript(businessId: string) {
    return `<script src="${appUrl}/navi-widget.js" data-business-id="${businessId}"></script>`;
  }

  function copyEmbed(businessId: string) {
    navigator.clipboard.writeText(getEmbedScript(businessId));
    setCopiedId(businessId);
    setTimeout(() => setCopiedId(null), 2000);
  }

  function statusBadge(status: string) {
    const map: Record<string, { variant: "default" | "success" | "warning" | "secondary"; label: string }> = {
      ready: { variant: "success", label: "Ready" },
      crawling: { variant: "warning", label: "Crawling..." },
      failed: { variant: "warning", label: "Failed" },
      pending: { variant: "secondary", label: "Pending" },
    };
    const s = map[status] ?? map.pending;
    return <Badge variant={s.variant}>{s.label}</Badge>;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
          <div className="flex items-center gap-2 font-semibold">
            <MessageCircle className="h-5 w-5 text-blue-600" />
            Navi
          </div>
          <div className="flex items-center gap-2">
            <Link href="/dashboard/add">
              <Button size="sm">
                <Plus className="h-4 w-4" />
                Add Website
              </Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        <h1 className="text-2xl font-bold text-slate-900">Your websites</h1>
        <p className="mt-1 text-slate-600">
          Manage connected sites and copy embed scripts.
        </p>

        {loading ? (
          <p className="mt-8 text-slate-500">Loading...</p>
        ) : businesses.length === 0 ? (
          <Card className="mt-8">
            <CardContent className="flex flex-col items-center py-12">
              <p className="text-slate-600">No websites yet.</p>
              <Link href="/dashboard/add" className="mt-4">
                <Button>
                  <Plus className="h-4 w-4" />
                  Add your first website
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="mt-8 space-y-4">
            {businesses.map((b) => (
              <Card key={b.id}>
                <CardHeader className="flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{b.name}</CardTitle>
                    <CardDescription>{b.website_url}</CardDescription>
                  </div>
                  {statusBadge(b.crawl_status)}
                </CardHeader>
                <CardContent>
                  <p className="mb-2 text-xs font-medium text-slate-500">
                    Embed script
                  </p>
                  <div className="flex items-start gap-2">
                    <code className="flex-1 overflow-x-auto rounded-lg bg-slate-100 p-3 text-xs text-slate-700">
                      {getEmbedScript(b.id)}
                    </code>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyEmbed(b.id)}
                    >
                      {copiedId === b.id ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
