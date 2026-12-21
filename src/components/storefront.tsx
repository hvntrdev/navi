"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  ShoppingBag,
  X,
  Minus,
  Search,
  Check,
} from "lucide-react";
import { Mark, Brand } from "./brand";

export const gear = [
  {
    name: "Alpine Shell",
    price: 189,
    detail: "Waterproof • 320 g • Rust",
    ask: "I need a light jacket for a rainy hike.",
    reply:
      "I’d go with the Alpine Shell. It’s waterproof and packs down small in your bag.",
    why: "A sealed hood and taped seams keep the rain out without adding a heavy lining.",
    short: "Rain protection",
    prompt: "What keeps me dry?",
    match: /rain|shell|jacket|waterproof|dry/i,
  },
  {
    name: "Traverse 24L",
    price: 128,
    detail: "24 liters • 680 g • Onyx",
    ask: "Which pack fits a full day on the trail?",
    reply:
      "Try the Traverse 24L. There’s room for lunch, water and an extra layer.",
    why: "Padded straps help spread the load, with side pockets for your water bottles.",
    short: "Day hikes",
    prompt: "Find a daypack",
    match: /pack|bag|lunch|carry|day hike/i,
  },
  {
    name: "Summit Fleece",
    price: 98,
    detail: "High pile • 410 g • Moss",
    ask: "I need a warm layer under $100.",
    reply:
      "The Summit Fleece is $98. Its high collar keeps the chill out on cool mornings.",
    why: "A soft midlayer for cold starts. Wear it under a shell in wet weather.",
    short: "Cold mornings",
    prompt: "Warm layers under $100",
    match: /fleece|cold|warm|100|chill/i,
  },
];
export function Item({ index, size = 64 }: { index: number; size?: number }) {
  return (
    <Image
      unoptimized
      src={"/ridge/item-" + index + ".webp"}
      width={size}
      height={size}
      alt={gear[index].name}
    />
  );
}
type Panel = number | "all" | "bag" | "search" | "jackets";
export function Storefront({ session }: { session: number }) {
  const [idx, select] = useState(0),
    [phase, step] = useState(5),
    [paused, pause] = useState(false),
    [open, toggle] = useState(true);
  const [panel, setPanel] = useState<Panel>("all"),
    [bag, add] = useState<number[]>([]),
    [search, filter] = useState(""),
    [unknown, warn] = useState(false),
    [more, showMore] = useState(false);
  const scene = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null),
    launcher = useRef<HTMLButtonElement>(null),
    field = useRef<HTMLInputElement>(null);
  const [active, setActive] = useState(false);
  const item = gear[idx];
  function ask(i: number) {
    select(i);
    step(5);
    toggle(true);
    pause(true);
    warn(false);
    showMore(false);
  }
  function browse(view: Panel) {
    pause(true);
    setPanel(view);
    filter("");
    dialog.current?.showModal();
  }
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function update() {
      setActive(visible && !document.hidden);
    }
    function motionPreference() {
      if (media.matches) {
        pause(true);
        step(5);
        toggle(true);
      }
    }
    const observer = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        update();
      },
      { threshold: 0.12 },
    );
    observer.observe(scene.current!);
    document.addEventListener("visibilitychange", update);
    motionPreference();
    media.addEventListener("change", motionPreference);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      media.removeEventListener("change", motionPreference);
    };
  }, []);
  useEffect(() => {
    if (!session) return;
    const frame = requestAnimationFrame(() => {
      ask(0);
      showMore(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [session]);
  useEffect(() => {
    if (paused || !active) return;
    const timer = setTimeout(() => {
      if (phase === 5) {
        step(0);
        toggle(false);
        select((idx + 1) % gear.length);
      } else {
        step(phase + 1);
        if (phase === 1) toggle(true);
      }
    }, [1400, 2300, 1500, 1400, 950, 8500][phase]);
    return () => clearTimeout(timer);
  }, [paused, phase, idx, active]);
  const moving = active && !paused;
  return (
    <div
      id="demo"
      ref={scene}
      className="demo"
      onFocusCapture={(e) => {
        if (!e.target.closest(".playback")) pause(true);
      }}
      onPointerDown={(e) => {
        if (!(e.target as HTMLElement).closest(".playback")) pause(true);
      }}
    >
      <div className={"scene " + (moving ? "moving" : "")}>
        <Image
          className="alps"
          src="/ridge/alps.webp"
          unoptimized
          preload
          fill
          alt="Hiker in a rust shell looking over the Alps"
        />
        <div className="ridgeBar">
          <button className="ridgeLogo" onClick={() => browse("all")}>
            <svg width="37" viewBox="0 0 46 26" fill="currentColor" aria-hidden>
              <path d="M0 25 15 1h7L7 25Zm12 0L27 1h6l13 24h-8L30 10l-9 15Zm14 0 4-7 4 7Z" />
            </svg>
            Ridge
          </button>
          <div className="departments">
            <button onClick={() => browse("all")}>Shop all</button>
            <button onClick={() => browse("jackets")}>Outerwear</button>
            <button onClick={() => browse(1)}>Packs</button>
          </div>
          <button aria-label="Search Ridge" onClick={() => browse("search")}>
            <Search />
          </button>
          <button aria-label="Sample bag" onClick={() => browse("bag")}>
            <ShoppingBag />
            {bag.length || null}
          </button>
        </div>
        <div className="campaign">
          <h2>
            Built for
            <br /> the ascent.
          </h2>
          <button onClick={() => browse("all")}>
            Shop collection <ArrowRight size={17} />
          </button>
        </div>
        {phase === 5 && idx !== 2 && (
          <button
            className={"spot spot" + idx}
            aria-label={"Explore " + item.name}
            onClick={() => browse(idx)}
          >
            <span />
          </button>
        )}
        {!open ? (
          <div className="launch">
            <button
              ref={launcher}
              aria-label="Open assistant"
              onClick={() => {
                toggle(true);
                step(2);
                requestAnimationFrame(() => field.current?.focus());
              }}
            >
              {phase === 1 && <span>Need a hand choosing gear?</span>}
              <Mark />
            </button>
          </div>
        ) : (
          <div
            className="sampleChat"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                toggle(false);
                requestAnimationFrame(() => launcher.current?.focus());
              }
            }}
          >
            <div className="chatHead">
              <Brand />
              <span className="chatStatus">Scripted demo</span>
              <button
                aria-label="Close assistant"
                onClick={() => {
                  toggle(false);
                  requestAnimationFrame(() => launcher.current?.focus());
                }}
              >
                <Minus size={18} />
              </button>
            </div>
            <div className="sampleBody" aria-live={paused ? "polite" : "off"}>
              {phase === 2 ? (
                <p>Heading outdoors? What can I help you find?</p>
              ) : (
                <>
                  <p className="bubble">{item.ask}</p>
                  {phase === 3 ? (
                    <p className="typing">•••</p>
                  ) : (
                    <p className="recommend">{item.reply}</p>
                  )}
                  {phase === 5 && (
                    <button
                      key={idx}
                      className="rec"
                      onClick={() => browse(idx)}
                    >
                      <Item index={idx} />
                      <span>
                        <b>{item.name}</b>${item.price}
                      </span>
                      <ArrowUpRight size={19} />
                    </button>
                  )}
                </>
              )}
              {unknown && (
                <small>Try one of these questions in the scripted demo.</small>
              )}
              {(more || unknown || phase === 2) && (
                <div className="choices">
                  {gear.map((g, i) => (
                    <button key={i} onClick={() => ask(i)}>
                      {g.prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <form
              className="ask"
              onSubmit={(e) => {
                e.preventDefault();
                const s = field.current!.value.trim();
                if (!s) return;
                const i = gear.findIndex((g) => g.match.test(s));
                if (i < 0) warn(true);
                else ask(i);
                field.current!.value = "";
              }}
            >
              <input
                ref={field}
                placeholder="Ask Navi..."
                aria-label="Ask Navi"
                maxLength={140}
                onFocus={() => showMore(true)}
              />
              <button aria-label="Send sample question">
                <ArrowUp size={18} />
              </button>
            </form>
          </div>
        )}
      </div>
      <div className="controls">
        <div className="playback">
          <button
            aria-label={paused ? "Play demo" : "Pause demo"}
            onClick={() => {
              if (paused) {
                toggle(true);
                step(5);
                showMore(false);
                warn(false);
              }
              pause(!paused);
            }}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <button
            aria-label="Restart demo"
            onClick={() => {
              ask(0);
              step(0);
              toggle(false);
              pause(false);
            }}
          >
            <RotateCcw size={16} />
          </button>
        </div>
        <span>Sample storefront</span>
        <div className="scenarios">
          <button
            aria-label="Previous scenario"
            onClick={() => ask((idx + 2) % 3)}
          >
            <ChevronLeft size={18} />
          </button>
          {gear.map((g, i) => (
            <button key={i} aria-pressed={idx === i} onClick={() => ask(i)}>
              {g.short}
            </button>
          ))}
          <button aria-label="Next scenario" onClick={() => ask((idx + 1) % 3)}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <dialog ref={dialog} className="sheet" aria-label="Ridge sample shop">
        <button
          className="dismiss"
          aria-label="Close shop"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <small>Ridge · Demo store</small>
        {typeof panel === "number" ? (
          <>
            <Item index={panel} size={230} />
            <h3>
              {gear[panel].name} · ${gear[panel].price}
            </h3>
            <small>{gear[panel].detail}</small>
            <p>{gear[panel].why}</p>
            <button
              className="btn"
              onClick={() => {
                if (!bag.includes(panel)) add([...bag, panel]);
                setPanel("bag");
              }}
            >
              {bag.includes(panel) ? "View sample bag" : "Add to sample bag"}{" "}
              <ShoppingBag size={17} />
            </button>
          </>
        ) : (
          <>
            <h3>
              {
                {
                  bag: "Sample bag",
                  search: "Find gear",
                  jackets: "Outerwear",
                  all: "Trail collection",
                }[panel]
              }
            </h3>
            {panel === "search" && (
              <input
                type="search"
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.preventDefault();
                    dialog.current?.close();
                  }
                }}
                placeholder="Search by name"
                aria-label="Search by name"
                value={search}
                onChange={(e) => filter(e.target.value)}
              />
            )}
            {gear.map((g, i) =>
              (panel === "jackets" && i === 1) ||
              (panel === "bag" && !bag.includes(i)) ||
              !g.name.toLowerCase().includes(search.toLowerCase()) ? null : (
                <button className="rec" key={i} onClick={() => setPanel(i)}>
                  <Item index={i} />
                  <span>
                    <b>{g.name}</b>${g.price}
                  </span>
                  {bag.includes(i) ? (
                    <Check size={17} />
                  ) : (
                    <ArrowUpRight size={18} />
                  )}
                </button>
              ),
            )}
            {panel === "search" &&
              !gear.some((g) =>
                g.name.toLowerCase().includes(search.toLowerCase()),
              ) && <p>No match. Try “Shell”.</p>}
            {panel === "bag" &&
              (bag.length ? (
                <>
                  <p>This is a demo. No orders or payments.</p>
                  <button className="textLink" onClick={() => add([])}>
                    Clear bag
                  </button>
                </>
              ) : (
                <p>Your sample bag is empty.</p>
              ))}
          </>
        )}
        {panel !== "all" && (
          <button
            className="textLink"
            onClick={() => {
              setPanel("all");
              filter("");
            }}
          >
            Browse all gear
          </button>
        )}
      </dialog>
    </div>
  );
}
