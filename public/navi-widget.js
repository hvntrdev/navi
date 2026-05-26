(function () {
  "use strict";

  var script = document.currentScript;
  var businessId = script && script.getAttribute("data-business-id");
  if (!businessId) {
    console.error("[Navi] Missing data-business-id on script tag");
    return;
  }

  var baseUrl = script.src.replace(/\/navi-widget\.js.*$/, "");
  var config = { name: "Navi", theme_color: "#2563eb", greeting_message: "Hi! Ask me anything." };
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
      "#navi-root * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }",
      "#navi-bubble { position: fixed; bottom: 24px; right: 24px; width: 56px; height: 56px; border-radius: 50%; border: none; cursor: pointer; box-shadow: 0 4px 20px rgba(0,0,0,0.15); display: flex; align-items: center; justify-content: center; z-index: 999999; transition: transform 0.2s; }",
      "#navi-bubble:hover { transform: scale(1.05); }",
      "#navi-panel { position: fixed; bottom: 96px; right: 24px; width: 380px; max-width: calc(100vw - 48px); height: 520px; max-height: calc(100vh - 120px); border-radius: 16px; background: #fff; box-shadow: 0 8px 40px rgba(0,0,0,0.12); display: none; flex-direction: column; z-index: 999999; overflow: hidden; }",
      "#navi-panel.open { display: flex; }",
      "#navi-header { padding: 16px 20px; color: #fff; font-weight: 600; font-size: 15px; }",
      "#navi-messages { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 12px; background: #f8fafc; }",
      ".navi-msg { max-width: 85%; padding: 10px 14px; border-radius: 12px; font-size: 14px; line-height: 1.5; word-wrap: break-word; }",
      ".navi-msg.user { align-self: flex-end; background: #e2e8f0; color: #1e293b; border-bottom-right-radius: 4px; }",
      ".navi-msg.bot { align-self: flex-start; background: #fff; color: #334155; border: 1px solid #e2e8f0; border-bottom-left-radius: 4px; }",
      ".navi-msg.loading { color: #94a3b8; font-style: italic; }",
      "#navi-input-row { display: flex; gap: 8px; padding: 12px 16px; border-top: 1px solid #e2e8f0; background: #fff; }",
      "#navi-input { flex: 1; border: 1px solid #e2e8f0; border-radius: 10px; padding: 10px 14px; font-size: 14px; outline: none; }",
      "#navi-input:focus { border-color: var(--navi-color, #2563eb); }",
      "#navi-send { border: none; border-radius: 10px; padding: 10px 16px; color: #fff; cursor: pointer; font-size: 14px; font-weight: 500; }",
      "#navi-send:disabled { opacity: 0.6; cursor: not-allowed; }",
      "#navi-powered { text-align: center; font-size: 11px; color: #94a3b8; padding: 6px; }",
    ].join("\n");
    document.head.appendChild(style);
  }

  function createWidget() {
    var root = document.createElement("div");
    root.id = "navi-root";
    document.body.appendChild(root);

    var color = config.theme_color || "#2563eb";
    root.style.setProperty("--navi-color", color);

    var panel = document.createElement("div");
    panel.id = "navi-panel";
    panel.innerHTML =
      '<div id="navi-header"></div>' +
      '<div id="navi-messages"></div>' +
      '<div id="navi-input-row">' +
      '<input id="navi-input" type="text" placeholder="Ask a question..." />' +
      '<button id="navi-send">Send</button>' +
      '</div>' +
      '<div id="navi-powered">Powered by Navi</div>';
    root.appendChild(panel);

    var header = panel.querySelector("#navi-header");
    header.style.background = color;
    header.textContent = config.name || "Chat";

    var bubble = document.createElement("button");
    bubble.id = "navi-bubble";
    bubble.style.background = color;
    bubble.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
    root.appendChild(bubble);

    var messagesEl = panel.querySelector("#navi-messages");
    var input = panel.querySelector("#navi-input");
    var sendBtn = panel.querySelector("#navi-send");
    sendBtn.style.background = color;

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
      if (isOpen && messages.length === 0) {
        addMessage(config.greeting_message || "Hi! How can I help?", "bot");
        messages.push({ role: "bot", text: config.greeting_message });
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

      var loading = addMessage("Thinking...", "bot loading");

      fetch(baseUrl + "/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ business_id: businessId, message: text }),
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          loading.remove();
          var reply = data.response || data.error || "Sorry, something went wrong.";
          addMessage(reply, "bot");
          messages.push({ role: "bot", text: reply });
        })
        .catch(function () {
          loading.remove();
          addMessage("Sorry, I couldn't connect. Please try again.", "bot");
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
