(function () {
  "use strict";

  var script = document.currentScript;
  var businessId = script && script.getAttribute("data-business-id");
  if (!businessId) {
    console.error("[Navi] Missing data-business-id on script tag");
    return;
  }

  var baseUrl = script.src.replace(/\/navi-widget\.js.*$/, "");
  var config = { name: "Navi", theme_color: "#1e293b", greeting_message: "How can I assist your navigation today?" };
  var isOpen = false;
  var messages = [];

  function fetchConfig() {
    return fetch(baseUrl + "/api/widget-config?business_id=" + businessId)
      .then(function (r) { return r.json(); })
      .then(function (d) { if (d.name) config = d; })
      .catch(function () {});
  }

  function injectStyles() {
    var style = document.createElement("style");
    style.textContent = [
      "#navi-root * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif; letter-spacing: -0.01em; }",
      /* Liquid Glass Bubble Icon */
      "#navi-bubble { position: fixed; bottom: 24px; right: 24px; width: 52px; height: 52px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.25); cursor: pointer; -webkit-backdrop-filter: blur(20px) saturate(160%); backdrop-filter: blur(20px) saturate(160%); background: rgba(255, 255, 255, 0.4); box-shadow: 0 10px 30px rgba(0,0,0,0.06), inset 0 1px 1px rgba(255,255,255,0.4); display: flex; align-items: center; justify-content: center; z-index: 999999; transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1); }",
      "#navi-bubble:hover { transform: scale(1.04) translateY(-2px); box-shadow: 0 14px 35px rgba(0,0,0,0.1), inset 0 1px 1px rgba(255,255,255,0.6); }",
      "#navi-bubble svg { transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); }",
      "#navi-bubble.active-open svg { transform: rotate(45deg); }",
      /* Liquid Glass Main Panel */
      "#navi-panel { position: fixed; bottom: 92px; right: 24px; width: 370px; max-width: calc(100vw - 48px); height: 560px; max-height: calc(100vh - 130px); border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.3); -webkit-backdrop-filter: blur(25px) saturate(170%); backdrop-filter: blur(25px) saturate(170%); background: rgba(255, 255, 255, 0.55); box-shadow: 0 20px 50px rgba(0,0,0,0.08), inset 0 1px 2px rgba(255,255,255,0.4); display: flex; flex-direction: column; z-index: 999999; overflow: hidden; opacity: 0; transform: translateY(20px) scale(0.95); pointer-events: none; transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1); }",
      "#navi-panel.open { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }",
      /* Clean Minimalist Header */
      "#navi-header { padding: 20px 24px; color: #111827; font-weight: 600; font-size: 15px; border-bottom: 1px solid rgba(0,0,0,0.05); display: flex; align-items: center; gap: 8px; }",
      "#navi-header-dot { width: 6px; height: 6px; border-radius: 50%; background: #10b981; }",
      /* Conversation Feed */
      "#navi-messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 14px; background: transparent; }",
      ".navi-msg { max-width: 85%; padding: 11px 15px; border-radius: 14px; font-size: 14px; line-height: 1.5; word-wrap: break-word; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }",
      ".navi-msg.user { align-self: flex-end; background: #111827; color: #ffffff; border-bottom-right-radius: 4px; box-shadow: 0 4px 12px rgba(0,0,0,0.04); }",
      ".navi-msg.bot { align-self: flex-start; background: rgba(255, 255, 255, 0.6); color: #1f2937; border: 1px solid rgba(0,0,0,0.06); border-bottom-left-radius: 4px; box-shadow: 0 4px 12px rgba(0,0,0,0.02); }",
      ".navi-msg.loading { color: #6b7280; font-style: normal; opacity: 0.7; background: transparent; border: none; padding-left: 4px; }",
      /* Path-Aware Interactive Suggestion Chips Container */
      "#navi-chips-container { display: flex; gap: 6px; padding: 0 20px 10px 20px; overflow-x: auto; scrollbar-width: none; }",
      "#navi-chips-container::-webkit-scrollbar { display: none; }",
      ".navi-chip { background: rgba(255, 255, 255, 0.7); border: 1px solid rgba(0,0,0,0.06); color: #374151; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; cursor: pointer; white-space: nowrap; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }",
      ".navi-chip:hover { background: #111827; color: #ffffff; border-color: #111827; transform: translateY(-1px); }",
      /* Input Utility Row */
      "#navi-input-row { display: flex; gap: 10px; padding: 16px 20px; border-top: 1px solid rgba(0,0,0,0.05); background: rgba(255, 255, 255, 0.4); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }",
      "#navi-input { flex: 1; border: 1px solid rgba(0,0,0,0.08); border-radius: 12px; padding: 11px 16px; font-size: 14px; color: #111827; background: rgba(255, 255, 255, 0.7); outline: none; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }",
      "#navi-input:focus { border-color: #111827; background: #ffffff; box-shadow: 0 0 0 3px rgba(0,0,0,0.03); }",
      "#navi-send { border: none; border-radius: 12px; padding: 11px 18px; color: #fff; background: #111827; cursor: pointer; font-size: 14px; font-weight: 500; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }",
      "#navi-send:hover { background: #1f2937; transform: translateY(-1px); }",
      "#navi-send:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }",
      "#navi-powered { text-align: center; font-size: 10px; color: #9ca3af; padding: 8px 6px 12px 6px; font-weight: 500; letter-spacing: 0.02em; text-transform: uppercase; border-top: none; }",
      /* Dynamic Target Scroll Highlight Effect */
      "@keyframes navi-focus-pulse { 0% { box-shadow: 0 0 0 0px rgba(17, 24, 39, 0.4); } 100% { box-shadow: 0 0 0 12px rgba(17, 24, 39, 0); } }",
      ".navi-highlight-target { animation: navi-focus-pulse 1.2s ease-out 2; border-radius: 6px; }"
    ].join("\n");
    document.head.appendChild(style);
  }

  function createWidget() {
    var root = document.createElement("div");
    root.id = "navi-root";
    document.body.appendChild(root);

    var panel = document.createElement("div");
    panel.id = "navi-panel";
    panel.innerHTML =
      '<div id="navi-header"><div id="navi-header-dot"></div><span id="navi-header-title"></span></div>' +
      '<div id="navi-messages"></div>' +
      '<div id="navi-chips-container"></div>' +
      '<div id="navi-input-row">' +
      '<input id="navi-input" type="text" placeholder="Ask or navigate..." />' +
      '<button id="navi-send">Send</button>' +
      '</div>' +
      '<div id="navi-powered">Navi Systems</div>';
    root.appendChild(panel);

    var titleEl = panel.querySelector("#navi-header-title");
    titleEl.textContent = config.name || "Navi";

    var bubble = document.createElement("button");
    bubble.id = "navi-bubble";
    /* Modern, abstract 4-pointed minimalist starburst instead of speech bubble */
    bubble.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111827" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M12 3l3 4.5M12 21l-3-4.5M3 12l4.5 3M21 12l-4.5-3"/></svg>';
    root.appendChild(bubble);

    var messagesEl = panel.querySelector("#navi-messages");
    var chipsContainer = panel.querySelector("#navi-chips-container");
    var input = panel.querySelector("#navi-input");
    var sendBtn = panel.querySelector("#navi-send");

    /* DYNAMIC PATH-AWARE CHIP CONFIGURATION */
    function renderSuggestionChips() {
      chipsContainer.innerHTML = "";
      var currentPath = window.location.pathname;
      var chips = [];

      if (currentPath === "/" || currentPath.indexOf("home") !== -1) {
        chips = ["Explore Projects", "View Collection", "Contact Support"];
      } else if (currentPath.indexOf("shop") !== -1 || currentPath.indexOf("store") !== -1) {
        chips = ["Shipping Info", "Return Policy", "Back to Home"];
      } else if (currentPath.indexOf("project") !== -1 || currentPath.indexOf("portfolio") !== -1) {
        chips = ["Tech Stack Used", "See Live Site", "Next Project"];
      } else {
        chips = ["Overview", "Help Guide", "Main Menu"];
      }

      chips.forEach(function (text) {
        var chip = document.createElement("button");
        chip.className = "navi-chip";
        chip.textContent = text;
        chip.addEventListener("click", function () {
          input.value = text;
          sendMessage();
        });
        chipsContainer.appendChild(chip);
      });
    }

    /* ACTION INTERCEPTOR ENGINE */
    function parseAndExecuteActions(rawResponse) {
      var cleanText = rawResponse;
      try {
        /* Intercept hidden or inline JSON instructions from the AI payload */
        var jsonMatch = rawResponse.match(/\{"action"\s*:\s*"[^"]+".*?\}/);
        if (jsonMatch) {
          var command = JSON.parse(jsonMatch[0]);
          cleanText = rawResponse.replace(jsonMatch[0], "").trim();

          if (command.action === "navigate" && command.url) {
            setTimeout(function () {
              window.location.href = command.url;
            }, 1000);
          } else if (command.action === "scroll_to" && command.target) {
            setTimeout(function () {
              var element = document.querySelector(command.target);
              if (element) {
                element.scrollIntoView({ behavior: "smooth", block: "center" });
                element.classList.add("navi-highlight-target");
                setTimeout(function () {
                  element.classList.remove("navi-highlight-target");
                }, 2400);
              }
            }, 600);
          }
        }
      } catch (e) {
        console.error("[Navi] Execution Interceptor failed:", e);
      }
      return cleanText || "Executing browser directive...";
    }

    function addMessage(text, role) {
      var el = document.createElement("div");
      el.className = "navi-msg " + role;
      el.textContent = text;
      messagesEl.appendChild(el);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return el;
    }

    function toggle() {
      isOpen = !isOpen;
      panel.classList.toggle("open", isOpen);
      bubble.classList.toggle("active-open", isOpen);
      if (isOpen && messages.length === 0) {
        addMessage(config.greeting_message || "How can I assist your navigation today?", "bot");
        messages.push({ role: "bot", text: config.greeting_message });
        renderSuggestionChips();
      }
    }

    bubble.addEventListener("click", toggle);

    function sendMessage() {
      var text = input.value.trim();
      if (!text) return;

      input.value = "";
      sendBtn.disabled = true;
      addMessage(text, "user");
      messages.push({ role: "user", text: text });

      var loading = addMessage("Analyzing window...", "bot loading");

      fetch(baseUrl + "/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          business_id: businessId, 
          message: text,
          current_page: window.location.pathname 
        }),
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          loading.remove();
          var rawReply = data.response || data.error || "Connection timed out.";
          
          /* Pass incoming content through the active interceptor before display */
          var finalDisplayReply = parseAndExecuteActions(rawReply);
          
          addMessage(finalDisplayReply, "bot");
          messages.push({ role: "bot", text: finalDisplayReply });
        })
        .catch(function () {
          loading.remove();
          addMessage("Network disconnect. Please refresh.", "bot");
        })
        .finally(function () {
          sendBtn.disabled = false;
          input.focus();
        });
    }

    sendBtn.addEventListener("click", sendMessage);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") sendMessage();
    });
  }

  injectStyles();
  fetchConfig().then(createWidget);
})();