"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Play,
  Check,
  Plus,
  Minus,
} from "lucide-react";
import { Brand, Mark } from "@/components/brand";
import { Storefront, Item, gear } from "@/components/storefront";
import { Preview } from "@/components/preview";
import Snippet from "@/components/snippet";
import { siteURL } from "@/lib/site";

const examples = [
  [
    "Ridge",
    "#313f2e",
    "Heading out on the trail? I can help you pick the right layer.",
    "circle",
    "#d7ddce",
  ],
  [
    "Loam Studio",
    "#8d472e",
    "Looking for a workshop? Tell me how much time you have for pottery.",
    "soft",
    "#ebd8c8",
  ],
  [
    "Fieldwork",
    "#253a51",
    "Planning a new space? Let’s find a design consultation that fits.",
    "soft",
    "#cfdbe0",
  ],
];
const story = [
  [
    "Understand",
    "A hiker needs a rain jacket light enough to carry all day. Navi listens for the details that matter.",
  ],
  [
    "Guide",
    "The fleece is warmer, but only the shell keeps out rain. Navi explains the difference.",
  ],
  [
    "Convert",
    "One tap takes the shopper to the right product on your site. You handle checkout.",
  ],
];
const plans = [
  ["Starter", 19, "One shop with a small collection"],
  ["Business", 49, "A growing catalog with more conversations"],
  ["Pro", 99, "Busy stores that need higher usage limits"],
];
export default function Landing() {
  const router = useRouter();
  const [delay, setDelay] = useState(30);
  const [menu, expand] = useState(false),
    [hidden, hide] = useState(false),
    [demo, start] = useState(0),
    [stage, choose] = useState(1),
    [brand, setBrand] = useState(0),
    [error, fail] = useState("");
  const setup = useRef<HTMLDialogElement>(null),
    hamburger = useRef<HTMLButtonElement>(null);
  const [name, theme_color, greeting_message, launcher_shape, bg] =
    examples[brand];
  useEffect(() => {
    let y = scrollY;
    function scroll() {
      if (Math.abs(y - scrollY) > 6) {
        hide(scrollY > y && scrollY > 110);
        y = scrollY;
      }
    }
    window.addEventListener("scroll", scroll, { passive: true });
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("shown");
          observer.unobserve(e.target);
        }
      }),
    );
    document
      .querySelectorAll(".story section")
      .forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", scroll);
      observer.disconnect();
    };
  }, []);
  function openSetup() {
    fail("");
    setup.current?.showModal();
  }
  return (
    <>
      <header
        className={"nav " + (menu ? "expanded" : hidden ? "hiddenNav" : "")}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            expand(false);
            hamburger.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) expand(false);
        }}
      >
        <a aria-label="Home" href="#home" onClick={() => expand(false)}>
          <Brand />
        </a>
        <nav id="links" onClick={() => expand(false)}>
          <a href="#product">Product</a>
          <a href="#demo" onClick={() => start(demo + 1)}>
            Live demo
          </a>
          <a href="#pricing">Pricing</a>
          <a href="/login">Sign in</a>
        </nav>
        <a className="btn" href="/login?new=1">
          Get started
        </a>
        <button
          ref={hamburger}
          className="hamburger"
          aria-label="Menu"
          aria-controls="links"
          aria-expanded={menu}
          onClick={() => {
            expand(!menu);
            if (!menu)
              requestAnimationFrame(() =>
                document.querySelector<HTMLElement>("#links a")?.focus(),
              );
          }}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main id="home">
        <div className="intro">
          <h1>
            Your best salesperson.
            <br />
            <span>Always on.</span>
          </h1>
          <p>
            Meet the AI that understands your business, helps your customers,
            and turns browsing into buying.
          </p>
          <div className="actions">
            <button className="btn ts-button" onClick={openSetup}>
              See Navi on your site <ArrowRight size={18} />
            </button>
            <a
              className="btn secondary"
              href="#demo"
              onClick={() => start(demo + 1)}
            >
              <Play size={15} fill="currentColor" />
              Try the live demo
            </a>
          </div>
        </div>
        <Storefront session={demo} />
        <div className="story">
          <section id="product" className="pair">
            <div>
              <h2>More than answers.</h2>
              {story.map(([title, desc], i) => (
                <div key={title} className="step">
                  <button aria-expanded={stage === i} onClick={() => choose(i)}>
                    {title}
                    {stage === i ? <Minus /> : <Plus />}
                  </button>
                  {stage === i && <p>{desc}</p>}
                </div>
              ))}
            </div>
            <div className="comparison" key={stage}>
              {stage === 0 ? (
                <>
                  <Item index={1} size={230} />
                  <p className="bubble">{gear[0].ask}</p>
                </>
              ) : stage === 1 ? (
                <>
                  <div>
                    {[0, 2].map((i) => (
                      <div key={i}>
                        <Item index={i} size={200} />
                        <strong>{gear[i].name}</strong>
                        {i ? "For warmth" : "For rain"}
                      </div>
                    ))}
                  </div>
                  <p>
                    <Mark /> Choose the shell for a wet trail.
                  </p>
                </>
              ) : (
                <>
                  <Item index={0} size={220} />
                  <a
                    href="#demo"
                    className="btn"
                    onClick={() => start(demo + 1)}
                  >
                    Explore the shell in the demo <ArrowRight size={16} />
                  </a>
                </>
              )}
            </div>
          </section>
          <section className="pair timing">
            <div className="invitation">
              <div key={delay}>
                <Mark />
                Need help choosing a layer?
              </div>
              <input
                aria-label="Invitation delay in seconds"
                type="range"
                min="15"
                step="15"
                max="90"
                value={delay}
                onChange={(e) => setDelay(Number(e.target.value))}
              />
              <div>
                Product page <span>After {delay} seconds</span>
              </div>
            </div>
            <div>
              <h2>Help at the right moment.</h2>
              <p>
                Give shoppers time to browse before offering help. Drag the
                slider to try a delay. You can turn invitations off in the
                dashboard. One dismissal keeps Navi quiet for the rest of the
                tab session.
              </p>
            </div>
          </section>
          <section className="pair">
            <div>
              <h2>Make it yours.</h2>
              <p>
                Try three sample brands. Set the greeting, color and shape to
                make Navi feel at home on your site.
              </p>
              <div className="swatches">
                {examples.map(([n, c], i) => (
                  <button
                    key={n}
                    aria-pressed={i === brand}
                    onClick={() => setBrand(i)}
                  >
                    <i style={{ background: c }}>
                      {i === brand && <Check size={15} />}
                    </i>
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <div className="sample" style={{ background: bg }}>
              <Preview
                theme={{
                  name,
                  theme_color,
                  greeting_message,
                  launcher_shape,
                  proactive: false,
                  dwell_seconds: 30,
                }}
              />
            </div>
          </section>
          <section className="pair install" id="install">
            <div>
              <h2>Install in minutes.</h2>
              <ol>
                <li>Connect a website you manage.</li>
                <li>Review what Navi can share and test a question.</li>
                <li>Copy your snippet into the site.</li>
              </ol>
              <a href="/docs" className="textLink">
                Read the setup guide <ArrowUpRight size={17} />
              </a>
            </div>
            <Snippet />
          </section>
          <section id="pricing">
            <h2>Pricing</h2>
            <p>
              Proposed monthly plans for the pilot. Usage limits and terms are
              still being set. Create a profile to start setup. No payment is
              collected.
            </p>
            {plans.map(([n, c, d]) => (
              <a className="plan" key={n} href={"/login?new=1&plan=" + n}>
                <strong>{n}</strong>
                <span>{d}</span>
                <b>
                  ${c}
                  <small>/month</small>
                </b>
                <ArrowUpRight />
              </a>
            ))}
          </section>
        </div>
      </main>
      <footer>
        <div>
          <h2>Meet your new salesperson.</h2>
          <button className="btn" onClick={openSetup}>
            Get started <ArrowRight size={18} />
          </button>
        </div>
        <nav>
          <a href="#product">Product</a>
          <a href="#pricing">Pricing</a>
          <a href="/docs">Docs</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="https://github.com/hvntrdev">Contact</a>
          <span>Built by hvntr.</span>
        </nav>
        <svg
          className="signature"
          role="img"
          aria-label="navi."
          viewBox="0 0 1010 285"
          fill="currentColor"
        >
          <path
            transform="translate(0,5) scale(7)"
            d="M2 15 35 1.8Q39 0 37.6 4L25 37Q23.7 40.5 22 37L17 24 27.6 12.4 15.6 21.3 2 18Q-1.5 17 2 15Z"
          />
          <text
            x="291"
            y="265"
            fontSize="355"
            fontWeight="780"
            letterSpacing="-17"
            textLength="695"
            lengthAdjust="spacingAndGlyphs"
          >
            navi.
          </text>
        </svg>
      </footer>
      <dialog ref={setup} className="sheet">
        <button
          className="dismiss"
          aria-label="Close"
          onClick={() => setup.current?.close()}
        >
          <X />
        </button>
        <Brand />
        <h3>See Navi on your site</h3>
        <p>
          Start with a public website you manage. You’ll sign in and approve any
          import first.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            try {
              const url = siteURL(
                String(new FormData(e.currentTarget).get("site")),
              );
              sessionStorage.setItem("navi-site", url.href);
              setup.current?.close();
              router.push("/login?new=1");
            } catch {
              fail(
                "Use a public HTTPS address such as shop.example.com, without a query or password.",
              );
            }
          }}
        >
          <label>
            Website
            <input
              name="site"
              placeholder="yourstore.com"
              required
              autoComplete="url"
              maxLength={256}
            />
          </label>
          <span role="alert">{error}</span>
          <button className="btn">
            Continue to setup <ArrowRight size={16} />
          </button>
        </form>
        <a
          className="textLink"
          href="#demo"
          onClick={() => {
            setup.current?.close();
            start(demo + 1);
          }}
        >
          Try the sample store first
        </a>
      </dialog>
    </>
  );
}
