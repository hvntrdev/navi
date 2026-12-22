"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Home } from "@/components/brand";
import { Preview, type Theme } from "@/components/preview";
import Snippet from "@/components/snippet";
import { api, configured } from "@/lib/config";
import { createClient } from "@/lib/supabase/client";
import {
  ChartNoAxesColumn,
  LayoutGrid,
  SlidersHorizontal,
  BookOpen,
  Code2,
  LogOut,
  ChevronRight,
  Check,
  Plus,
} from "lucide-react";

type Business = Theme & { id: string; website_url: string; verified: boolean };
type Source = {
  id: string;
  title: string;
  content_chunk: string;
  published_at: string | null;
  url: string;
  kind: string;
};
const sample: Business = {
  id: "",
  website_url: "https://ridge.example",
  name: "Ridge",
  theme_color: "#235bfa",
  greeting_message:
    "Heading out on the trail? I can help you pick the right layer.",
  launcher_shape: "circle",
  proactive: true,
  dwell_seconds: 30,
  verified: false,
};
const tabs = {
  Overview: LayoutGrid,
  Agent: SlidersHorizontal,
  Knowledge: BookOpen,
  Analytics: ChartNoAxesColumn,
  Installation: Code2,
};
type Tab = keyof typeof tabs;
function settings({
  name,
  greeting_message,
  theme_color,
  launcher_shape,
  proactive,
  dwell_seconds,
}: Business) {
  return {
    name,
    greeting_message,
    theme_color,
    launcher_shape,
    proactive,
    dwell_seconds,
  };
}
function current(s: Source) {
  return (
    s.published_at === "sample" ||
    (!!s.published_at &&
      Date.parse(s.published_at) > Date.now() - 90 * 86400000)
  );
}
const sampleSources: Source[] = [
  {
    id: "1",
    title: "Alpine Shell",
    content_chunk:
      "A waterproof, packable layer for wet trails. Rust, 320 g, $189.",
    url: "https://ridge.example/shell",
    kind: "product",
    published_at: "sample",
  },
  {
    id: "2",
    title: "Store policy",
    content_chunk: "A private draft is never sent to the public assistant.",
    url: "",
    kind: "note",
    published_at: null,
  },
];
export default function Dashboard() {
  const router = useRouter();
  const [stats, totals] = useState<{
    responses: number;
    recommendations: number;
  } | null>(null);
  const [list, setList] = useState<Business[]>(configured ? [] : [sample]),
    [tab, go] = useState<Tab>(configured ? "Overview" : "Agent"),
    [active, pick] = useState(0),
    [draft, edit] = useState<Theme>(sample),
    [sources, setSources] = useState<Source[]>(configured ? [] : sampleSources);
  const [loading, load] = useState(configured),
    [busy, wait] = useState(false),
    [message, info] = useState(""),
    [error, fail] = useState(""),
    [test, testing] = useState(false);
  const b = list[active];
  useEffect(() => {
    const params = new URLSearchParams(location.search),
      t = params.get("tab");

    if (!configured) return;
    api("businesses")
      .then(({ businesses }: { businesses: Business[] }) => {
        if (t && Object.hasOwn(tabs, t)) go(t as Tab);
        const i = Math.max(
          0,
          businesses.findIndex((v) => v.id === params.get("business")),
        );
        setList(businesses);
        pick(i);
        if (businesses[i]) edit(settings(businesses[i]));
      })
      .catch((e) => fail(e.message))
      .finally(() => load(false));
  }, []);
  useEffect(() => {
    if (!b?.id) return;
    let cancelled = false;
    api("knowledge?business_id=" + b.id)
      .then((v) => {
        if (!cancelled) setSources(v.documents);
      })
      .catch((e) => {
        if (!cancelled) fail(e.message);
      });
    return () => {
      cancelled = true;
    };
  }, [b]);
  useEffect(() => {
    if (!b?.id || tab !== "Analytics") return;
    let cancelled = false;
    api("analytics?business_id=" + b.id)
      .then((v) => {
        if (!cancelled) totals(v);
      })
      .catch((e) => {
        if (!cancelled) fail(e.message);
      });
    return () => {
      cancelled = true;
    };
  }, [b, tab]);
  async function perform(fn: () => Promise<void>) {
    if (busy) return;
    wait(true);
    info("");
    fail("");
    try {
      await fn();
    } catch (e) {
      fail((e as Error).message);
    } finally {
      wait(false);
    }
  }
  function change(t: Tab) {
    if (t === tab) return;
    totals(null);
    go(t);
    info("");
    fail("");
    testing(false);
  }
  function update(p: Partial<Theme>) {
    edit({ ...draft, ...p });
  }
  function modify(path: string, payload: object, done?: () => void) {
    perform(async () => {
      const data = await api(path, { business_id: b.id, ...payload });
      setSources(data.documents);
      info(data.message || "Knowledge updated.");
      done?.();
    });
  }
  if (loading || !b)
    return (
      <main className="center">
        <div>
          <Home />
          <h1>
            {loading
              ? "Opening workspace…"
              : error
                ? "Workspace unavailable"
                : "Welcome to Navi"}
          </h1>
          {error ? (
            <>
              <p role="alert">{error}</p>
              <button className="btn" onClick={() => location.reload()}>
                Try again
              </button>
            </>
          ) : (
            !loading && (
              <a className="btn" href="/dashboard/add">
                Create your business profile
              </a>
            )
          )}
        </div>
      </main>
    );
  const count = sources.filter(current).length;
  return (
    <main className="workspace">
      <aside>
        <Home />
        <select
          aria-label="Business"
          value={active}
          disabled={busy}
          onChange={(e) => {
            const i = Number(e.target.value);
            pick(i);
            totals(null);
            edit(settings(list[i]));
            setSources([]);
            change("Overview");
          }}
        >
          {list.map((v, i) => (
            <option key={i} value={i}>
              {v.name}
            </option>
          ))}
        </select>
        <nav>
          {(Object.keys(tabs) as Tab[]).map((t) => {
            const Icon = tabs[t];
            return (
              <button
                key={t}
                aria-pressed={tab === t}
                disabled={busy}
                onClick={() => change(t)}
              >
                <Icon size={18} />
                {t}
              </button>
            );
          })}
        </nav>
        {configured ? (
          <>
            <a href="/dashboard/add">
              <Plus size={17} />
              Add business
            </a>
            <button
              onClick={async () => {
                await createClient().auth.signOut();
                router.push("/login");
              }}
            >
              <LogOut size={18} />
              Sign out
            </button>
          </>
        ) : (
          <Link href="/#film">Watch the launch film</Link>
        )}
      </aside>
      <div className="desk">
        <small>
          {b.name} /{" "}
          {configured
            ? "Workspace"
            : "Sample workspace · Changes last until you refresh"}
        </small>
        <h1>{tab}</h1>
        {tab === "Overview" && (
          <div className="stack">
            <h3>Set up your assistant</h3>
            <p>
              {b.website_url} ·{" "}
              {b.verified ? "Domain verified" : "Domain verification pending"}
            </p>
            <p>
              {count} approved {count === 1 ? "source" : "sources"} available to
              shoppers. {sources.length - count} private or expired.
            </p>
            {(["Knowledge", "Agent", "Installation"] as Tab[]).map((t, i) => (
              <button className="rowAction" key={t} onClick={() => change(t)}>
                {
                  [
                    "Add and approve product information",
                    "Customize and test your assistant",
                    "Get the website embed",
                  ][i]
                }
                <ChevronRight size={19} />
              </button>
            ))}
            {configured && (
              <details>
                <summary>Remove this business</summary>
                <p>
                  Deleting a business permanently removes its configuration,
                  knowledge and usage counters.
                </p>
                <button
                  className="textLink"
                  disabled={busy}
                  onClick={() => {
                    if (
                      confirm(
                        "Permanently delete " + b.name + " and its knowledge?",
                      )
                    )
                      perform(async () => {
                        await api(
                          "businesses",
                          { business_id: b.id },
                          "DELETE",
                        );
                        location.reload();
                      });
                  }}
                >
                  Delete business
                </button>
              </details>
            )}
          </div>
        )}
        {tab === "Agent" && (
          <div className="editor">
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault();
                perform(async () => {
                  const data = configured
                    ? (
                        await api("save-config", {
                          business_id: b.id,
                          ...draft,
                        })
                      ).business
                    : { ...b, ...draft };
                  setList(list.map((v, i) => (i === active ? data : v)));
                  info(
                    configured
                      ? "Agent settings saved."
                      : "Updated for this preview only.",
                  );
                });
              }}
            >
              <label>
                Business name
                <input
                  required
                  maxLength={60}
                  value={draft.name}
                  onChange={(e) => update({ name: e.target.value })}
                />
              </label>
              <label>
                Welcome message
                <textarea
                  required
                  maxLength={220}
                  rows={3}
                  value={draft.greeting_message}
                  onChange={(e) => update({ greeting_message: e.target.value })}
                />
              </label>
              <div className="fieldPair">
                <label>
                  Accent color
                  <span className="colorField">
                    <input
                      type="color"
                      value={draft.theme_color}
                      onChange={(e) => update({ theme_color: e.target.value })}
                    />
                    {draft.theme_color}
                  </span>
                </label>
                <label>
                  Launcher
                  <select
                    value={draft.launcher_shape}
                    onChange={(e) => update({ launcher_shape: e.target.value })}
                  >
                    <option value="circle">Circle</option>
                    <option value="soft">Rounded square</option>
                  </select>
                </label>
              </div>
              <label className="box">
                <input
                  type="checkbox"
                  checked={draft.proactive}
                  onChange={(e) => update({ proactive: e.target.checked })}
                />
                Offer help on product and pricing pages
              </label>
              {draft.proactive && (
                <label>
                  Wait before offering help
                  <select
                    value={draft.dwell_seconds}
                    onChange={(e) =>
                      update({ dwell_seconds: Number(e.target.value) })
                    }
                  >
                    {[15, 30, 45, 60, 90].map((n) => (
                      <option key={n} value={n}>
                        {n} seconds
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <div className="actions">
                <button className="btn" disabled={busy}>
                  {busy
                    ? "Saving…"
                    : configured
                      ? "Save changes"
                      : "Apply preview"}
                  <Check size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    edit(settings(b));
                    info("");
                  }}
                >
                  Reset
                </button>
              </div>
            </form>
            <div className="test">
              <strong>
                {test ? "Test approved sources" : "Appearance preview"}
              </strong>
              <Preview
                theme={
                  {
                    ...draft,
                    approvedOrigin: URL.canParse(b.website_url)
                      ? new URL(b.website_url).origin
                      : "",
                  } as Theme
                }
                id={test ? b.id : undefined}
              />
              {configured ? (
                <>
                  <button
                    className="textLink"
                    disabled={!count}
                    onClick={() => testing(!test)}
                  >
                    {test
                      ? "Return to appearance"
                      : count
                        ? "Test saved knowledge"
                        : "Approve knowledge first"}
                  </button>
                  <small>
                    Test messages use OpenAI and count toward your limit.
                  </small>
                </>
              ) : (
                <small>Scripted questions · Close to see your launcher</small>
              )}
            </div>
          </div>
        )}
        {tab === "Knowledge" && (
          <div className="stack">
            <p>
              Only approved entries are public. Review accuracy and remove
              sensitive information before publishing. Approval expires after 90
              days.
            </p>
            {configured && (
              <>
                <button
                  className="rowAction"
                  disabled={!b.verified || busy}
                  onClick={() => modify("crawl", {})}
                >
                  {b.verified
                    ? "Import website as private drafts"
                    : "Website import awaits domain verification"}
                  <ChevronRight size={16} />
                </button>
                <details>
                  <summary>Add a product, service or public fact</summary>
                  <form
                    className="stack"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const form = e.currentTarget;
                      modify(
                        "upload-doc",
                        Object.fromEntries(new FormData(form)),
                        () => form.reset(),
                      );
                    }}
                  >
                    <label>
                      Type
                      <select name="kind">
                        <option value="product">Product or service</option>
                        <option value="note">Information</option>
                      </select>
                    </label>
                    <label>
                      Title
                      <input required name="title" maxLength={80} />
                    </label>
                    <label>
                      Details including any verified price
                      <textarea name="content" required maxLength={800} />
                    </label>
                    <label>
                      Page URL on your website (required for products)
                      <input name="url" type="url" />
                    </label>
                    <label>
                      Optional product image URL on your website
                      <input name="image" type="url" />
                    </label>
                    <button className="btn" disabled={busy}>
                      Save private draft
                    </button>
                  </form>
                </details>
                <label>
                  Import a UTF-8 text file (16 KB maximum)
                  <input
                    type="file"
                    accept=".txt,text/plain"
                    disabled={busy}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (!file) return;
                      if (file.size > 16384 || !file.name.endsWith(".txt")) {
                        fail("Choose a .txt file up to 16 KB.");
                        return;
                      }
                      perform(async () => {
                        const content = await file.text();
                        const data = await api("upload-doc", {
                          business_id: b.id,
                          title: file.name,
                          content,
                          kind: "file",
                        });
                        setSources(data.documents);
                        info("Imported as private drafts.");
                      });
                    }}
                  />
                </label>
              </>
            )}
            {!sources.length && (
              <p>No knowledge yet. Add your first product to get started.</p>
            )}
            {sources.map((s) => (
              <article key={s.id}>
                <small>
                  {current(s)
                    ? "Public"
                    : s.published_at
                      ? "Expired"
                      : "Private draft"}{" "}
                  · {s.kind}
                </small>
                <h3>{s.title}</h3>
                <p>{s.content_chunk}</p>
                <small>{s.url}</small>
                {configured && (
                  <div className="actions">
                    <button
                      className="textLink"
                      disabled={busy}
                      onClick={() =>
                        modify("knowledge", {
                          id: s.id,
                          action: current(s) ? "hide" : "publish",
                        })
                      }
                    >
                      {current(s) ? "Make private" : "Approve for shoppers"}
                    </button>
                    <button
                      disabled={busy}
                      onClick={() => {
                        if (confirm("Delete this source?"))
                          modify("knowledge", { id: s.id, action: "delete" });
                      }}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </article>
            ))}
            <button className="btn" onClick={() => change("Agent")}>
              Continue to agent
            </button>
          </div>
        )}
        {tab === "Analytics" && (
          <div className="stack">
            <h3>Last 30 days</h3>
            <p>
              Public replies prepared by Navi, including today in UTC. Dashboard
              tests are excluded.
            </p>
            {stats?.responses ? (
              <>
                <div className="rowAction">
                  Replies prepared <strong>{stats.responses}</strong>
                </div>
                <div className="rowAction">
                  Replies with product recommendations{" "}
                  <strong>{stats.recommendations}</strong>
                </div>
                <small>
                  A recommendation counts once per reply, even if two products
                  were shown. Delivery and purchases are not tracked.
                </small>
              </>
            ) : (
              <p>
                {configured && !stats
                  ? error || "Loading counts…"
                  : "No recorded replies yet. Counts will appear after the installed assistant answers a question."}
              </p>
            )}
          </div>
        )}
        {tab === "Installation" && (
          <div className="stack">
            <h3>Connect your site</h3>
            <p>
              {b.verified
                ? "Approved for " + b.website_url
                : "Before activation, the pilot operator must verify control of your domain. Contact the project owner with your public host and business ID."}
            </p>
            {!count && (
              <p>
                Approve at least one source and test your assistant before you
                install.
              </p>
            )}
            <Snippet id={b.id || undefined} />
            <a className="textLink" href="/docs">
              Installation guide
            </a>
          </div>
        )}
        {busy && <p role="status">Working…</p>}
        <p role="status">{message}</p>
        <p role="alert">{error}</p>
      </div>
    </main>
  );
}
