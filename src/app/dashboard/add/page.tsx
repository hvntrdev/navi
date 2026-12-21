"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { Home } from "@/components/brand";
import { api, configured } from "@/lib/config";
export default function Add() {
  const router = useRouter();
  const website = useRef<HTMLInputElement>(null);
  const [busy, load] = useState(false),
    [error, fail] = useState("");
  useEffect(() => {
    if (website.current)
      website.current.value = sessionStorage.getItem("navi-site") || "";
  }, []);
  return (
    <main className="center">
      <div>
        <Home />
        <h1>Add a business</h1>
        {configured ? (
          <form
            className="stack"
            onSubmit={async (e) => {
              e.preventDefault();
              load(true);
              try {
                const data = await api("businesses", {
                  name: new FormData(e.currentTarget).get("name"),
                  website_url: website.current?.value,
                  authorized: true,
                });
                sessionStorage.removeItem("navi-site");
                router.push(
                  "/dashboard?business=" + data.business.id + "&tab=Knowledge",
                );
              } catch (err) {
                fail((err as Error).message);
                load(false);
              }
            }}
          >
            <label>
              Business name
              <input name="name" required maxLength={60} />
            </label>
            <label>
              Website
              <input
                required
                ref={website}
                placeholder="yourstore.com"
                maxLength={256}
              />
            </label>
            <label className="box">
              <input type="checkbox" required />I manage this site and have
              permission to share its public content.
            </label>
            <p>
              We’ll need to verify the domain before imports and installation.
              You can add product details manually in the meantime.
            </p>
            <span role="alert">{error}</span>
            <button className="btn" disabled={busy}>
              {busy ? "Creating…" : "Continue to knowledge"}
            </button>
          </form>
        ) : (
          <p>
            Business creation needs a Supabase connection. The sample dashboard
            is available.
          </p>
        )}
        <a className="textLink" href="/dashboard">
          Back to dashboard
        </a>
      </div>
    </main>
  );
}
