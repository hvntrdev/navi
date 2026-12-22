(function () {
  const script = document.currentScript;
  if (!script?.parentElement) return;
  const id = script.dataset.businessId;
  const inline = script.dataset.preview === "inline";
  const catalog = script.dataset.preview === "catalog";
  const wrapper = script.parentElement;
  const origin = new URL(script.src).origin;
  const endpoint = (path) =>
    origin + "/api/" + path + "?business_id=" + encodeURIComponent(id);
  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });
  function make(tag, parent, text, cls) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    parent.append(el);
    return el;
  }
  function button(parent, label, text, fn) {
    const el = make("button", parent, text);
    el.setAttribute("aria-label", label);
    el.type = "button";
    el.onclick = fn;
    return el;
  }
  function mark(parent) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 40 40");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(svg.namespaceURI, "path");
    path.setAttribute(
      "d",
      "M2 16.7 36.6 1.5Q39.3.3 38.4 3L26.3 38Q25.4 40.6 24.1 38L17.9 25.1 30.4 10.1 14.7 22.1 2.2 19Q-.6 18.3 2 16.7Z",
    );
    svg.append(path);
    parent.append(svg);
  }
  if (
    window.FontFace &&
    ![...document.fonts].some((f) => f.family === "Navi Figtree")
  ) {
    const face = new FontFace(
      "Navi Figtree",
      'url("' + origin + '/figtree.woff2")',
      { weight: "300 900", display: "swap" },
    );
    document.fonts.add(face);
  }
  function render(theme) {
    root.replaceChildren();
    const color = /^#[0-9a-f]{6}$/i.test(theme.theme_color)
      ? theme.theme_color
      : "#235bfa";
    const luminance = [1, 3, 5].reduce((sum, n, i) => {
      const v = parseInt(color.slice(n, n + 2), 16) / 255;
      return (
        sum +
        (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4) *
          [0.2126, 0.7152, 0.0722][i]
      );
    }, 0);
    const light = luminance > 0.179;
    const round = theme.launcher_shape === "soft" ? "16px" : "50%";
    make(
      "style",
      root,
      `

 :host{all:initial;display:block;font:16px/1.4 "Navi Figtree",sans-serif;color:#13151a;letter-spacing:-.018em;--accent:${color};--contrast:${light ? "#000" : "white"};${inline ? "" : "position:fixed;z-index:2147483000;bottom:max(22px,env(safe-area-inset-bottom));right:clamp(16px,2vw,36px);"}}
 *{box-sizing:border-box} [hidden]{display:none!important}
 button,input,select{font:inherit;color:inherit;background:none;border:0;padding:0;letter-spacing:inherit}button,select{cursor:pointer}button{transition:background .18s,transform .18s}button:hover{transform:translateY(-1px)}:focus-visible{outline:2px solid #235bfa;outline-offset:2px}
 svg{width:26px;fill:currentColor;display:block;flex:none}
 section{width:${inline ? "100%" : "min(388px,100vw - 36px)"};height:${inline ? "440px" : "min(536px,var(--vh,100dvh) - 44px)"};border-radius:26px;display:flex;flex-direction:column;overflow:hidden}
 section,aside,.launch{background:white;box-shadow:0 16px 64px #10183325,0 2px 7px #111c3914,0 0 0 1px #050b1b0c;animation:open .23s cubic-bezier(.22,.8,.34,1)}
 .launch,form button,.product button,p.me{background:var(--accent);color:var(--contrast)}
 .launch{margin-left:auto;border-radius:${round};display:grid;place-items:center;width:60px;height:60px;box-shadow:0 6px 24px #12245230,inset 0 1px 2px #ffffff55}
 .launch:hover{transform:scale(1.06)}.launch svg{width:30px;translate:-1px 1px}
 header,form,aside{display:flex;align-items:center;padding:16px 19px;gap:10px}
 header{border-bottom:1px solid #e9eaef}header>svg{color:var(--accent)}
 header b{display:block;font-size:17px;line-height:1.2;overflow-wrap:anywhere}header small{font-size:13px;color:#555a64}
 .logo{width:78px;height:auto}.label{border-left:1px solid #ddd;padding-left:11px}
 header button,aside button:last-child{margin-left:auto;font-size:23px;width:34px;height:34px;flex:none;background:#f4f5f7;border-radius:50%;line-height:1}
 aside{margin-bottom:10px;border-radius:18px;width:min(310px,100vw - 32px)}aside button:first-child{text-align:left}
 main{flex:1;overflow:auto;overscroll-behavior:contain;padding:20px;overflow-wrap:anywhere;scrollbar-width:thin}
 p{margin:0 0 14px;white-space:pre-line}p.me{margin-left:auto;border-radius:17px 17px 4px 17px;padding:10px 15px;width:fit-content;max-width:90%}
 main button{border:1px solid #d8dce4;border-radius:22px;display:block;padding:10px 14px;margin-top:8px;font-size:15px;font-weight:550;text-align:left}main button:hover{border-color:var(--accent)}
 .selection{display:flex;gap:10px;margin-bottom:18px}
 .selection figure{flex:1;margin:0;background:#f5f4f2;border-radius:14px;overflow:hidden;text-align:center;font-size:14px;font-weight:550;padding-bottom:8px}
 .selection img{width:100%;height:76px;object-fit:contain;background:#d6ccc5;display:block;margin-bottom:7px}
 main{container-type:size}
 @container (height < 320px){.selection{display:none}}
 .prompts button:after{content:"→";margin-left:10px;color:var(--accent)}
 form{margin:6px 15px 12px;border:1px solid #d8dce4;border-radius:30px;padding:7px 7px 7px 16px;box-shadow:0 2px 7px #17284b08}input{min-width:0;flex:1;font-size:16px;outline:none!important}form:focus-within{border-color:var(--accent)}
 form button{border-radius:50%;width:36px;height:36px;font-size:22px}footer{text-align:center;color:#616571;font-size:12px;padding:0 0 13px}footer a{color:inherit}
 details,.product{border:1px solid #e0e2ea;padding:12px;border-radius:18px;margin:0 0 12px}summary{cursor:pointer;font-weight:600}details a{color:inherit;text-decoration:underline}details img{width:60px;height:60px;object-fit:cover;border-radius:9px;float:right;margin-left:8px}
 details.sample summary{line-height:45px}details.sample img{width:45px;height:45px}
 .product{display:grid;grid-template-columns:104px 1fr;align-items:center;gap:10px 16px;animation:open .26s ease-out}
 .product img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:11px}
 .product b{font-size:17px;display:block}.product button{font-size:14px;border:0;padding:8px 13px;text-align:center}
 .product select{border:1px solid #d8dce4;padding:5px;border-radius:8px}
 .product>div+div,.product p{grid-column:1/-1;margin:0}.product p{font-size:14px}
 .product button.remove{background:#eff1f8;color:#141721}
 .dots i{display:inline-block;background:#707580;border-radius:50%;width:6px;height:6px;margin-right:4px;animation:pulse .75s infinite alternate}.dots i:nth-child(2){animation-delay:.12s}.dots i:last-child{animation-delay:.24s}
 @keyframes pulse{to{transform:translateY(-4px);opacity:.35}}
 ${
   inline
     ? ""
     : `@media(max-width:560px),(max-height:480px){
 :host{right:max(10px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom))}.launch{width:clamp(46px,13vw,54px);height:clamp(46px,13vw,54px)}.launch svg{width:25px}
 :host([data-open]){top:var(--top,0);height:var(--vh,100dvh);bottom:auto;right:0;left:0;display:flex;align-items:flex-end;background:#11132238}
 section{width:100%;max-height:100%;height:min(574px,100%);border-radius:24px 24px 0 0;padding-bottom:env(safe-area-inset-bottom)}
 header{padding:12px 16px}main{padding:15px}.product{grid-template-columns:85px 1fr}
 }@media(max-height:480px){footer{display:none}header{padding:7px 16px}form{margin:5px 12px}}`
 }
 @keyframes open{from{opacity:0;transform:translateY(8px)}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
 `,
    );
    const section = make("section", root);
    section.setAttribute("aria-label", "Shopping assistant");
    const header = make("header", section);
    if (catalog) {
      const logo = make("img", header, "", "logo");
      logo.src = origin + "/wordmark.svg";
      logo.alt = "Navi";
      make("small", header, "Sample catalog", "label");
    } else {
      mark(header);
      const title = make("div", header);
      make("b", title, theme.name);
      make("small", title, id ? "AI shopping assistant" : "Sample assistant");
    }
    const log = make("main", section);
    log.setAttribute("role", "log");
    log.tabIndex = 0;
    make("p", log, theme.greeting_message);
    const form = make("form", section);
    const input = make("input", form);
    input.placeholder = "Ask a question\u2026";
    input.setAttribute("aria-label", "Your question");
    input.maxLength = 500;
    input.required = true;
    input.autocomplete = "off";
    const send = make("button", form, "\u2191");
    send.setAttribute("aria-label", "Send message");
    const footer = make("footer", section, "Powered by Navi \u00b7 ");
    const privacy = make("a", footer, "Privacy");
    privacy.href = origin + "/privacy";
    privacy.target = "_blank";
    privacy.rel = "noopener noreferrer";
    const notice = make("aside", root);
    notice.hidden = true;
    const key = "navi:quiet:" + id;
    function silence() {
      notice.hidden = true;
      try {
        sessionStorage.setItem(key, "1");
      } catch {}
    }
    let trigger;
    const viewport = window.visualViewport;
    function fit() {
      const pinned = log.scrollHeight - log.scrollTop - log.clientHeight < 8;
      host.style.setProperty("--vh", (viewport?.height ?? innerHeight) + "px");
      host.style.setProperty("--top", (viewport?.offsetTop ?? 0) + "px");
      if (pinned) log.scrollTop = log.scrollHeight;
    }
    function stopTracking() {
      viewport?.removeEventListener("resize", fit);
      viewport?.removeEventListener("scroll", fit);
    }
    function open(e) {
      trigger = e?.detail instanceof HTMLElement ? e.detail : launch;
      silence();
      host.setAttribute("data-open", "");
      if (catalog)
        wrapper.dispatchEvent(
          new CustomEvent("navi:panel", { bubbles: true, detail: true }),
        );
      section.hidden = false;
      launch.hidden = true;
      if (!inline) {
        fit();
        viewport?.addEventListener("resize", fit);
        viewport?.addEventListener("scroll", fit);
      }
      input.focus({ preventScroll: true });
    }
    const launch = button(root, "Open shopping assistant", "", open);
    launch.className = "launch";
    mark(launch);
    function close() {
      host.removeAttribute("data-open");
      if (catalog) {
        delete wrapper.dataset.open;
        wrapper.dispatchEvent(
          new CustomEvent("navi:panel", { bubbles: true, detail: false }),
        );
      }
      section.hidden = true;
      launch.hidden = false;
      stopTracking();
      (trigger?.isConnected && trigger.getClientRects().length
        ? trigger
        : launch
      ).focus({ preventScroll: true });
    }
    host.addEventListener("click", (e) => {
      if (e.composedPath()[0] === host && !section.hidden) close();
    });
    button(header, "Close shopping assistant", "\u00d7", close);
    section.hidden = !inline;
    launch.hidden = inline;
    if (catalog) {
      wrapper.addEventListener("navi:open", open);
      wrapper.addEventListener(
        "navi:dispose",
        () => {
          stopTracking();
          wrapper.removeEventListener("navi:open", open);
        },
        { once: true },
      );
      if (wrapper.dataset.open) open();
    }
    section.onkeydown = (e) => {
      if (
        !inline &&
        e.key === "Tab" &&
        matchMedia("(max-width:560px),(max-height:480px)").matches
      ) {
        const last = privacy.offsetHeight
          ? privacy
          : send.disabled
            ? input
            : send;
        const first = header.querySelector("button");
        if (
          (e.shiftKey && e.target === first) ||
          (!e.shiftKey && e.target === last)
        ) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
      }
    };
    if (!inline && theme.proactive && theme.dwell_seconds >= 15) {
      const first = location.pathname;
      const allowed = () =>
        !document.hidden &&
        location.pathname === first &&
        /\/(products?|shop|services?|pricing)(\/|$)/i.test(first) &&
        !/(checkout|cart|payment|account|login|booking)/i.test(location.href) &&
        !document.querySelector(
          "input:focus,textarea:focus,select:focus,[contenteditable]:focus,dialog[open]",
        );
      button(
        notice,
        "Ask for help",
        /pricing/i.test(first)
          ? "Need help choosing a plan?"
          : "Can I help you compare options?",
        () => launch.click(),
      );
      button(notice, "Dismiss invitation", "\u00d7", silence);
      setTimeout(() => {
        try {
          if (!allowed() || !section.hidden || sessionStorage.getItem(key))
            return;
          sessionStorage.setItem(key, "1");
          notice.hidden = false;
          const watch = setInterval(() => {
            if (!allowed()) silence();
            if (notice.hidden) clearInterval(watch);
          }, 400);
          setTimeout(silence, 15000);
        } catch {
          /* Stay quiet without session storage. */
        }
      }, theme.dwell_seconds * 1000);
    }
    const prompts = make("div", log, "", "prompts");
    if (catalog) {
      const selection = make("div", prompts, "", "selection");
      for (const [i, name] of ["Alpine Shell", "Summit Fleece"].entries()) {
        const figure = make("figure", selection);
        const img = make("img", figure);
        img.alt = "";
        img.src = origin + "/ridge/jacket-" + i + ".webp";
        make("figcaption", figure, name);
      }
    }
    const questions = catalog
      ? ["Which one will keep me dry?", "Which jacket is warmer?"]
      : id
        ? ["Help me choose", "Compare two options"]
        : theme.name === "Loam Studio"
          ? ["Find a workshop", "How long is a class?"]
          : theme.name === "Fieldwork"
            ? ["Plan a consultation", "What should I bring?"]
            : ["What keeps me dry?", "Find a daypack"];
    questions.forEach((q) => button(prompts, q, q, () => ask(q)));
    let history = [],
      busy = false,
      retry;
    function action(product) {
      const url = new URL(product.url);
      if (
        url.origin !== (inline ? theme.approvedOrigin : location.origin) ||
        url.protocol !== "https:"
      )
        return;
      const card = make("details", log);
      card.open = true;
      if (product.image && new URL(product.image).origin === url.origin) {
        const img = make("img", card);
        img.alt = "";
        img.referrerPolicy = "no-referrer";
        img.src = product.image;
      }
      make("summary", card, product.title);
      make("p", card, product.text);
      const link = make("a", card, "View on site \u2197");
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    function recommend(message, reply) {
      reply.className = "";
      reply.removeAttribute("aria-label");
      const warm =
        /warm|cold|fleece|cheap|budget|insulat|soft|black|less|under|cozy|winter/i;
      const rain = /rain|wet|dry|water|shell|storm|blue|hood|wind/i;
      const both =
        /compar|differ|both|versus|price|cost|how much|vs\b|options|which jacket should/i.test(
          message,
        ) ||
        (warm.test(message) && rain.test(message));
      const products = both
        ? [0, 1]
        : rain.test(message)
          ? [0]
          : warm.test(message)
            ? [1]
            : [];
      reply.textContent = both
        ? "The Alpine Shell keeps out rain. The Summit Fleece is warmer and costs $60 less."
        : products[0] === 0
          ? "Go with the Alpine Shell. Its waterproof fabric and sealed seams keep rain out."
          : products[0] === 1
            ? "Choose the Summit Fleece. Its thick pile traps heat on cold, dry days."
            : "I can compare two sample jackets for rain, warmth or price. What matters most to you?";
      if (!products.length) log.append(prompts);
      for (const i of products) {
        const name = i ? "Summit Fleece" : "Alpine Shell";
        const price = i ? "$129" : "$189";
        const card = make("article", log, "", "product");
        const img = make("img", card);
        img.src = origin + "/ridge/jacket-" + i + ".webp";
        img.alt = i ? "Charcoal fleece" : "Blue hooded shell";
        const info = make("div", card);
        make("b", info, name);
        make("span", info, price);
        const view = button(info, "View " + name, "View jacket", () => {
          view.hidden = true;
          const detail = make("div", card);
          make(
            "p",
            detail,
            i
              ? "Charcoal · High-pile fleece with a zip chest pocket. Layer under a shell in rain."
              : "Cobalt · Waterproof hooded jacket with sealed seams and zip pockets.",
          );
          const label = make("label", detail, "Size ");
          const size = make("select", label);
          for (const value of ["XS", "S", "M", "L", "XL"])
            make("option", size, value);
          size.value = "M";
          const add = button(
            detail,
            "Add to sample bag",
            "Add to sample bag",
            () => {
              const receipt = make(
                "p",
                card,
                name +
                  " · " +
                  size.value +
                  " · " +
                  price +
                  " added to your sample bag. No payment or order.",
              );
              receipt.setAttribute("role", "status");
              detail.hidden = true;
              const remove = button(
                receipt,
                "Remove from sample bag",
                "Remove",
                () => {
                  receipt.remove();
                  detail.hidden = false;
                  add.focus();
                },
              );
              remove.className = "remove";
              remove.focus();
            },
          );
          size.focus();
          detail.scrollIntoView({ block: "nearest", behavior: "instant" });
        });
      }
    }
    async function ask(message, again = false) {
      if (!message || busy) return;
      if (log.childElementCount > 80) {
        while (log.childElementCount > 60) log.firstElementChild.remove();
      }
      busy = true;
      send.disabled = true;
      if (catalog) input.focus({ preventScroll: true });
      prompts.querySelector(".selection")?.remove();
      prompts.remove();
      retry?.remove();
      input.value = "";
      if (!again) make("p", log, message, "me");
      const reply = make("p", log, "Checking\u2026");
      log.scrollTop = log.scrollHeight;
      try {
        if (catalog) {
          reply.textContent = "";
          reply.className = "dots";
          reply.setAttribute("aria-label", "Navi is typing");
          for (let i = 0; i < 3; i++) make("i", reply);
          await new Promise((resolve) => setTimeout(resolve, 800));
          recommend(message, reply);
          return;
        }
        if (!id) {
          const samples = [
            "For wet trails, try the waterproof Alpine Shell.",
            "The Traverse 24L fits a full day\u2019s gear.",
            "Our sample beginner class covers hand building.",
            "The sample class runs for two hours.",
            "Start with a short call to discuss your space.",
            "A sketch and room dimensions are a good start.",
          ];
          const i = [
            "What keeps me dry?",
            "Find a daypack",
            "Find a workshop",
            "How long is a class?",
            "Plan a consultation",
            "What should I bring?",
          ].indexOf(message);
          reply.textContent =
            samples[i] || "This preview only answers the sample questions.";
          if (theme.name === "Ridge" && (i === 0 || i === 1)) {
            const card = make("details", log);
            const title = make(
              "summary",
              card,
              i === 0 ? "Alpine Shell  $189" : "Traverse 24L  $128",
            );
            const img = make("img", title);
            img.src = origin + "/ridge/item-" + i + ".webp";
            img.alt = "";
            make(
              "p",
              card,
              i === 0
                ? "Sealed seams and a hood keep the rain out."
                : "Padded straps and side pockets for water.",
            );
            card.className = "sample";
          } else {
            for (const choice of prompts.children)
              choice.hidden = choice.textContent === message;
            log.append(prompts);
          }
          return;
        }
        const res = await fetch(endpoint("chat"), {
          method: "POST",
          credentials: inline ? "same-origin" : "omit",
          headers: {
            "Content-Type": "application/json",
            ...(inline ? {} : { Authorization: "Bearer " + theme.token }),
          },
          body: JSON.stringify({
            message,
            history,
            preview: inline,
            page: inline
              ? "other"
              : /\/products?\//.test(location.pathname)
                ? "product"
                : /\/pricing/.test(location.pathname)
                  ? "pricing"
                  : "other",
          }),
          signal: AbortSignal.timeout(32000),
        });
        if (!res.ok || !res.body) throw Error();
        const reader = res.body
          .pipeThrough(new TextDecoderStream())
          .getReader();
        let pending = "",
          complete = false;
        reply.textContent = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          pending += value;
          const lines = pending.split("\n");
          pending = lines.pop();
          for (const line of lines) {
            const event = JSON.parse(line);
            if (event.type === "text") reply.textContent += event.value;
            if (event.type === "done") {
              complete = true;
              if (["show_product", "compare_products"].includes(event.action))
                event.items.forEach(action);
            }
            log.scrollTop = log.scrollHeight;
          }
        }
        if (!complete) throw Error();
        history = [...history, message].slice(-3);
      } catch {
        reply.textContent = "I couldn\u2019t get an answer. Please try again.";
        retry = button(log, "Retry", "Retry", () => {
          reply.remove();
          ask(message, true);
        });
      } finally {
        busy = false;
        send.disabled = false;
        log.scrollTop = log.scrollHeight;
      }
    }
    form.onsubmit = (e) => {
      e.preventDefault();
      ask(input.value.trim());
    };
  }
  if (catalog) {
    if (!wrapper.isConnected) return;
    wrapper.append(host);
    render({
      greeting_message:
        "Picking a jacket for your hike? I can help you compare the shell and the fleece.",
    });
  } else if (inline) {
    wrapper.append(host);
    const refresh = () => render(JSON.parse(wrapper.dataset.theme));
    refresh();
    new MutationObserver(refresh).observe(wrapper, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
  } else if (id) {
    fetch(endpoint("widget-config"), {
      credentials: "omit",
      referrerPolicy: "origin",
    })
      .then(async (res) => {
        if (res.ok) {
          render(await res.json());
          document.body.append(host);
        }
      })
      .catch(() => {});
  }
})();
