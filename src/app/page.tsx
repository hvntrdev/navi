"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState, useEffect, useRef, type MouseEvent } from "react";
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  ArrowUp,
} from "lucide-react";
import { Brand, Mark } from "@/components/brand";
import LaunchFilm from "@/components/launch-film";
import Snippet from "@/components/snippet";
import { siteURL } from "@/lib/site";

function Navigation() {
  const [menu, expand] = useState(false),
    [hidden, hide] = useState(false);
  const hamburger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // Restoration and hash navigation can scroll long after mount. Only
    // collapse the pill after the visitor takes control of scrolling.
    let previous = scrollY,
      active = false;
    function reset() {
      previous = scrollY;
      active = false;
      hide(false);
      expand(false);
    }
    function enable() {
      active = true;
    }
    function keyboard(e: KeyboardEvent) {
      if (
        [
          "ArrowDown",
          "ArrowUp",
          "PageDown",
          "PageUp",
          "Home",
          "End",
          " ",
        ].includes(e.key)
      )
        enable();
    }
    function scroll() {
      const y = Math.max(0, scrollY),
        delta = y - previous;
      if (!active || y < 80) {
        previous = y;
        hide(false);
        return;
      }
      if (delta > 46 || delta < -12) {
        hide(delta > 0);
        previous = y;
      }
    }
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    for (const name of ["pageshow", "popstate", "hashchange", "resize"])
      window.addEventListener(name, reset, options);
    for (const name of ["wheel", "touchmove", "pointermove"])
      window.addEventListener(
        name,
        (e) => {
          if (e instanceof PointerEvent && !e.buttons) return;
          enable();
        },
        options,
      );
    window.addEventListener("keydown", keyboard, options);
    window.addEventListener("scroll", scroll, options);
    return () => controller.abort();
  }, []);
  return (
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
        <a href="#film">Launch film</a>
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
  );
}
const plans = [
  ["Starter", 19, "One shop with a small collection"],
  ["Business", 49, "A growing catalog with more conversations"],
  ["Pro", 99, "Busy stores that need higher usage limits"],
];
export default function Landing() {
  const router = useRouter();
  const setup = useRef<HTMLDialogElement>(null);
  const widget = useRef<HTMLDivElement>(null);
  const [error, fail] = useState("");
  useEffect(() => {
    const container = widget.current!;
    const script = document.createElement("script");
    script.src = "/navi-widget.js";
    script.dataset.preview = "catalog";
    container.append(script);
    return () => {
      container.dispatchEvent(new Event("navi:dispose"));
      container.replaceChildren();
    };
  }, []);
  function openWidget(e: MouseEvent<HTMLButtonElement>) {
    setup.current?.close();
    const container = widget.current!;
    container.dataset.open = "true";
    container.dispatchEvent(
      new CustomEvent("navi:open", { detail: e.currentTarget }),
    );
  }
  function openSetup() {
    fail("");
    setup.current?.showModal();
  }
  return (
    <>
      <Navigation />
      <main id="home">
        <div className="intro">
          <h1>
            An AI salesperson <br />
            for your online store<span>.</span>
          </h1>
          <p>
            Navi helps shoppers compare products, get answers, and choose what
            to buy.
          </p>
          <div className="actions">
            <button className="btn blue" onClick={openWidget}>
              Try Navi <ArrowRight size={19} />
            </button>
            <a className="btn secondary" href="#film">
              Watch the launch <ArrowDown size={17} />
            </a>
          </div>
        </div>
        <div id="demo">
          <LaunchFilm />
        </div>
        <section className="pair" id="product">
          <div className="copy">
            <h2>Which one will keep me dry?</h2>
            <p>
              The fleece is warmer. The shell keeps the rain out. Navi explains
              the difference, then takes the shopper straight to the jacket that
              fits their hike.
            </p>
            <button className="textLink" onClick={openWidget}>
              Try Navi <ArrowRight size={17} />
            </button>
          </div>
          <div className="jackets">
            {["Alpine Shell", "Summit Fleece"].map((name, i) => (
              <figure key={name}>
                <Image
                  src={"/ridge/jacket-" + i + ".webp"}
                  alt={i ? "Charcoal zip fleece" : "Cobalt rain shell"}
                  width={560}
                  height={560}
                  unoptimized
                />
                <figcaption>
                  {name}
                  <span>{i ? "$129" : "$189"}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="timing">
          <div className="copy">
            <h2>Give shoppers room to browse.</h2>
            <p>
              Choose when Navi offers help on a product page. If a shopper
              dismisses the invitation, Navi stays quiet for the rest of the tab
              session.
            </p>
          </div>
          <div className="landscape">
            <button onClick={openWidget}>
              <Mark />
              Can I help you compare options?
              <ArrowUpRight size={18} />
            </button>
          </div>
        </section>
        <section className="pair" id="install">
          <div className="copy">
            <h2>One snippet for your store.</h2>
            <p>
              Verify your website with the pilot team. Approve your product
              details, test a question, then paste your snippet before the
              closing body tag.
            </p>
            <div className="actions">
              <button className="btn" onClick={openSetup}>
                See Navi on your site <ArrowRight size={16} />
              </button>
              <a className="textLink" href="/docs">
                Setup guide <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <Snippet />
        </section>
        <section id="pricing">
          <div className="copy">
            <h2>Pilot pricing</h2>
            <p>
              These monthly prices are proposed. Usage limits and terms are
              still being set. No payment is collected during setup.
            </p>
          </div>
          {plans.map(([name, price, desc]) => (
            <a className="plan" key={name} href={"/login?new=1&plan=" + name}>
              <strong>{name}</strong>
              <span>{desc}</span>
              <b>
                ${price}
                <small> / month</small>
              </b>
              <ArrowUpRight />
            </a>
          ))}
        </section>
      </main>
      <footer className="end">
        <div>
          <h2>Meet your new salesperson.</h2>
          <button className="btn blue" onClick={openWidget}>
            Try Navi <ArrowRight size={18} />
          </button>
        </div>
        <nav>
          <a href="#product">Product</a>
          <a href="#film">Launch film</a>
          <a href="#pricing">Pricing</a>
          <a href="/docs">Docs</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="https://github.com/hvntrdev">Contact</a>
          <a href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </nav>
        <Brand />
      </footer>
      <div ref={widget} id="assistant" />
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
        <button className="textLink" onClick={openWidget}>
          Try Navi
        </button>
      </dialog>
    </>
  );
}
