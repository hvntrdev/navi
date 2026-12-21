(function () {
  const script = document.currentScript;
  if (!script?.parentElement) return;
  const id = script.dataset.businessId;
  const inline = script.dataset.preview === "inline";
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
      "M2 15 35 1.8Q39 0 37.6 4L25 37Q23.7 40.5 22 37L17 24 27.6 12.4 15.6 21.3 2 18Q-1.5 17 2 15Z",
    );
    svg.append(path);
    parent.append(svg);
  }
  function render(theme) {
    root.replaceChildren();
    const color = /^#[0-9a-f]{6}$/i.test(theme.theme_color)
      ? theme.theme_color
      : "#262921";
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
 :host{all:initial;display:block;font:15px/1.45 system-ui,sans-serif;color:#191b17;--accent:${color};--contrast:${light ? "#000" : "white"};${inline ? "" : "position:fixed;z-index:2147483000;bottom:max(18px,env(safe-area-inset-bottom));right:16px;"}}
 *{box-sizing:border-box} [hidden]{display:none!important}
 button,input{font:inherit;color:inherit;border:none;background:none;padding:0}button{cursor:pointer;transition:transform .2s}button:hover{transform:translateY(-1px)}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid #b05e24;outline-offset:2px}
 svg{width:26px;fill:currentColor;display:block;flex:none}
 section{width:${inline ? "100%" : "min(364px,100vw - 32px)"};height:${inline ? "410px" : "min(525px,100dvh - 48px)"};border-radius:22px;display:flex;flex-direction:column;overflow:hidden}
 section,aside,.launch{background:white;box-shadow:0 14px 48px #15161020,0 1px 4px #15161014;animation:open .28s cubic-bezier(.22,.8,.34,1)}
 .launch,header,form button{background:var(--accent);color:var(--contrast)}
 .launch{margin-left:auto;border-radius:${round};display:grid;place-items:center;width:58px;height:58px}
 header,form,aside{display:flex;align-items:center;padding:17px;gap:12px}header b{display:block;font-size:17px;line-height:1.2;overflow-wrap:anywhere}header small{font-size:12px}
 header button,aside button:last-child{margin-left:auto;font-size:23px;min-width:32px}
 aside{margin-bottom:10px;border-radius:18px;width:min(310px,100vw - 32px)}aside button:first-child{text-align:left}
 main{flex:1;overflow:auto;overscroll-behavior:contain;padding:17px;overflow-wrap:anywhere}
 p{margin:0 0 12px;white-space:pre-line}p.me{margin-left:auto;background:#f0f1ed;border-radius:16px 16px 4px 16px;padding:10px 14px;width:fit-content;max-width:90%}
 main button{border:1px solid #d8dcd4;border-radius:22px;display:block;padding:8px 13px;margin-top:7px;font-size:14px;text-align:left}
 form{margin:12px;border:1px solid #d8dcd4;border-radius:30px;padding:7px 7px 7px 14px}input{min-width:0;flex:1;font-size:16px}
 form button{border-radius:50%;width:35px;height:35px;font-size:22px}footer{text-align:center;color:#62665e;font-size:11px;padding:0 0 11px}footer a{color:inherit}
 details{border:1px solid #d8dcd4;padding:12px;border-radius:14px;margin-bottom:10px}summary{cursor:pointer;font-weight:600}details a{color:inherit;text-decoration:underline}img{width:60px;height:60px;object-fit:cover;border-radius:9px;float:right;margin-left:8px}
 details.sample{margin-bottom:0;padding:8px}details.sample summary{line-height:45px}details.sample img{width:45px;height:45px}details.sample p{padding:8px;margin:0}
 @keyframes open{from{opacity:0;transform:translateY(8px)}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
 `,
    );
    const section = make("section", root);
    section.setAttribute("aria-label", "Shopping assistant");
    const header = make("header", section);
    mark(header);
    const title = make("div", header);
    make("b", title, theme.name);
    make("small", title, id ? "AI shopping assistant" : "Sample assistant");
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
    const footer = make("footer", section, "Powered by navi. \u00b7 ");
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
    const launch = button(root, "Open shopping assistant", "", () => {
      silence();
      section.hidden = false;
      launch.hidden = true;
      input.focus();
    });
    launch.className = "launch";
    mark(launch);
    function close() {
      section.hidden = true;
      launch.hidden = false;
      launch.focus();
    }
    button(header, "Close shopping assistant", "\u00d7", close);
    section.hidden = !inline;
    launch.hidden = inline;
    section.onkeydown = (e) => {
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
    const prompts = make("div", log);
    const questions = id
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
    async function ask(message, again = false) {
      if (!message || busy) return;
      if (log.childElementCount > 80) {
        while (log.childElementCount > 60) log.firstElementChild.remove();
      }
      busy = true;
      send.disabled = true;
      prompts.remove();
      retry?.remove();
      input.value = "";
      if (!again) make("p", log, message, "me");
      const reply = make("p", log, "Checking\u2026");
      log.scrollTop = log.scrollHeight;
      try {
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
  if (inline) {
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
