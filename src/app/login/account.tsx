"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Home } from "@/components/brand";
import { configured } from "@/lib/config";
import { createClient } from "@/lib/supabase/client";
import { ArrowRight } from "lucide-react";
export default function Login({
  signup,
  plan,
  error,
}: {
  signup: boolean;
  plan: string;
  error: boolean;
}) {
  const router = useRouter();
  const [join, toggle] = useState(signup),
    [msg, set] = useState(
      error ? "That link could not be verified. Please try again." : "",
    ),
    [busy, load] = useState(false);
  return (
    <main className="center">
      <div>
        <Home />
        <h1>{join ? "Set up Navi" : "Sign in"}</h1>
        {plan && (
          <p>{plan} is a proposed plan. Setup does not start a subscription.</p>
        )}
        {configured ? (
          <form
            className="stack"
            onSubmit={async (e) => {
              e.preventDefault();
              load(true);
              set("");
              const form = new FormData(e.currentTarget),
                credentials = {
                  email: String(form.get("email")),
                  password: String(form.get("password")),
                };
              try {
                const { auth } = createClient();
                const { data, error } = join
                  ? await auth.signUp({
                      ...credentials,
                      options: {
                        emailRedirectTo: location.origin + "/auth/callback",
                      },
                    })
                  : await auth.signInWithPassword(credentials);
                if (error) throw error;
                if (data.session) router.replace("/dashboard");
                else set("Check your inbox for a confirmation link.");
              } catch {
                set(
                  "Could not continue. Check your email and password and try again.",
                );
              } finally {
                load(false);
              }
            }}
          >
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                required
                minLength={join ? 8 : 1}
                autoComplete={join ? "new-password" : "current-password"}
              />
            </label>
            <span role="status">{msg}</span>
            <button disabled={busy} className="btn">
              {busy ? "Please wait…" : join ? "Create account" : "Sign in"}
              <ArrowRight size={18} />
            </button>
            <button
              type="button"
              onClick={() => {
                toggle(!join);
                set("");
              }}
            >
              {join ? "Already have an account? Sign in" : "Create an account"}
            </button>
          </form>
        ) : (
          <div className="stack">
            <p>
              Sign-in and website imports are unavailable in this preview.
              Explore a sample workspace or try the sample catalog. No website
              has been scanned.
            </p>
            <a className="btn" href="/dashboard">
              Explore sample dashboard <ArrowRight size={17} />
            </a>
            <Link className="textLink" href="/#film">
              Watch the launch film
            </Link>
          </div>
        )}
        <small>
          <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a>
        </small>
      </div>
    </main>
  );
}
